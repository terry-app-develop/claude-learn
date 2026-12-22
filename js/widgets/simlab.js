/* =========================================================
   AI 회사 시뮬레이터 (카드 type 'simlab')
   업무 카드를 직원에게 끌어다 놓고(폰은 눌러서) 실행하면, 일과 인수인계 파일이 조직도 위를 움직인다.
   card.staff = [{ id, e, name, sub }]      첫 번째가 총괄('pm')
   card.jobs  = [{ id, e, short, text, load, doing, r:{ staffId:{ k:'ok|note|bad', say } } }]
   일하는 순서는 조사(find) → 계획(plan) → 서버(server)·화면(screen) → 검토(review)
   책상 막대와 '박자'는 연습용으로 정한 값이고 진짜로 잰 숫자가 아님
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;
  // 책상 막대: 이전 길이로 그린 다음 새 길이로 바꿔서 차오르는 게 보이게 한다
  function bar(key, v, old) { return '<i class="sm-desk"><u data-b="' + key + '" data-v="' + v + '" style="width:' + (old[key] || 0) + '%"></u></i>'; }
  function grow(el, old) {
    void el.offsetWidth;
    el.querySelectorAll('[data-b]').forEach(function (u) { var v = +u.getAttribute('data-v'); old[u.getAttribute('data-b')] = v; u.style.width = v + '%'; u.classList.toggle('hi', v > 75); });
  }

  CC.cards.simlab = function (card, ctx) {
    var at = {}, picked = null, running = false, load = {}, did = {}, report = null, finished = false, cap = '', old = {};
    var calm = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var GOALS = [
      { id: 'all', t: '총괄에게 **전부** 맡기고 실행해 보기', h: '어떤 사고가 나는지 먼저 보자. 아래 버튼을 누르면 한 번에 맡겨져.' },
      { id: 'clean', t: '이번에는 **사고 없이** 끝내기', h: '카드를 알맞은 직원에게 옮겨 봐.' },
      { id: 'par', t: '서버와 화면을 **각자 방에서 동시에** 하기', h: '사고 없이 끝내면서 두 방이 같이 일하게 해 봐.' }
    ];
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="sm-tray"></div><div class="sm-act"></div>' +
      '<div class="sm-out" aria-live="polite"></div>' +
      '<div class="sm-chart"><div class="sm-node sm-me" data-n="me"><span aria-hidden="true">🧑‍💼</span><b>나</b><small>사장님</small></div><div class="sm-pm"></div><div class="sm-team"></div></div></div>');
    var q = function (s) { return el.querySelector(s); };
    function job(id) { return card.jobs.filter(function (j) { return j.id === id; })[0]; }
    function who(id) { return card.staff.filter(function (s) { return s.id === id; })[0]; }
    function node(id) { return q('[data-n="' + id + '"]'); }
    function placed() { return card.jobs.every(function (j) { return at[j.id]; }); }

    function chip(j, long) {
      return '<div class="sm-job' + (picked === j.id ? ' picked' : '') + '" draggable="' + !running + '" role="button" tabindex="0" aria-pressed="' + (picked === j.id) + '" data-j="' + j.id + '">' + j.e + ' ' + esc(long ? j.text : j.short) + '</div>';
    }
    function staffNode(s) {
      var bad = report && report.some(function (r) { return r.k === 'bad' && r.s === s.id; });
      return '<div class="sm-node' + (picked ? ' armed' : '') + (bad ? ' bad' : '') + '" data-n="' + s.id + '" data-s="' + s.id + '" tabindex="' + (picked ? 0 : -1) + '" role="group" aria-label="' + esc(s.name) + '">' +
        '<span aria-hidden="true">' + s.e + '</span><b>' + esc(s.name) + '</b><small>' + esc(s.sub) + '</small>' +
        bar(s.id, Math.min(100, load[s.id] || 0), old) +
        '<div class="sm-jobs">' + card.jobs.filter(function (j) { return at[j.id] === s.id; }).map(function (j) { return chip(j); }).join('') + '</div></div>';
    }
    function draw() {
      var left = GOALS.filter(function (g) { return !did[g.id]; });
      q('.vs-task').innerHTML = left.length
        ? '<div class="vs-count">할 일 ' + (GOALS.length - left.length + 1) + ' / ' + GOALS.length + '</div><div class="vs-goal">' + CC.mdInline(left[0].t) + '</div><p>' + CC.mdInline(left[0].h) + '</p>'
        : '<div class="vs-goal">회사가 제대로 돌아가!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !left.length);
      var rest = card.jobs.filter(function (j) { return !at[j.id]; });
      q('.sm-tray').innerHTML = rest.length ? '<small>업무 카드</small>' + rest.map(function (j) { return chip(j, true); }).join('') : '';
      q('.sm-act').innerHTML = '<button type="button" class="btn primary" data-a="run"' + (placed() && !running ? '' : ' disabled') + '>실행</button>' +
        (did.all ? '' : '<button type="button" class="btn" data-a="all"' + (running ? ' disabled' : '') + '>총괄에게 전부 맡기기</button>') +
        '<button type="button" class="btn ghost" data-a="reset"' + (running ? ' disabled' : '') + '>처음부터</button>';
      q('.sm-pm').innerHTML = staffNode(card.staff[0]);
      q('.sm-team').innerHTML = card.staff.slice(1).map(staffNode).join('');
      drawOut();
      grow(el, old);
    }
    function drawOut() {
      var h;
      if (running) h = '<p>' + CC.mdInline(cap) + '</p>';
      else if (report) {
        var bad = report.filter(function (r) { return r.k === 'bad'; }), note = report.filter(function (r) { return r.k !== 'bad'; });
        h = '<p class="' + (bad.length ? 'no' : 'ok') + '"><b>' + (bad.length ? '사고 ' + bad.length + '건' : '사고 없이 끝!') + '</b> 모두 ' + report.beats + '박자 걸렸어.</p><ul>' +
          bad.map(function (r) { return '<li class="no">' + CC.mdInline(r.say) + '</li>'; }).join('') +
          note.map(function (r) { return '<li>' + CC.mdInline(r.say) + '</li>'; }).join('') + '</ul>';
      } else h = '<p>' + (picked ? '이제 맡길 직원을 눌러.' : placed() ? '다 맡겼어. 실행을 눌러 봐.' : '카드를 직원에게 끌어다 놔. 카드를 누르고 직원을 눌러도 돼.') + '</p>';
      q('.sm-out').innerHTML = h;
    }

    // 파일이 한 직원에게서 다른 직원에게로 날아간다
    function fly(from, to, text, nth) {
      var a = node(from), b = node(to), box = q('.sm-chart');
      if (!a || !b || from === to) return;
      var o = box.getBoundingClientRect(), A = a.getBoundingClientRect(), B = b.getBoundingClientRect();
      var t = CC.el('<div class="sm-fly" aria-hidden="true">' + esc(text) + '</div>');
      box.appendChild(t);
      var w = t.offsetWidth / 2;
      function pos(R) { return 'translate(' + Math.max(0, Math.min(o.width - 2 * w, R.left - o.left + R.width / 2 - w)) + 'px,' + (R.top - o.top + 8 + (nth || 0) * 34) + 'px)'; }
      t.style.transform = pos(B);
      if (!calm && t.animate) t.animate([{ transform: pos(A) }, { transform: pos(B) }], { duration: 900, easing: 'ease-in-out' });
      setTimeout(function () { t.remove(); }, 1250);
    }
    function name(id) { return '**' + who(id).name + '**'; }

    function run() {
      running = true; picked = null; report = null; load = {};
      var found = [], beats = [], one = at.server === at.screen, pair = !one || at.server === 'sub';
      card.jobs.forEach(function (j) { var r = j.r[at[j.id]]; if (r.k === 'note' && one && !pair && j.id !== 'review') return; if (r.k !== 'ok') found.push({ k: r.k, s: at[j.id], say: r.say }); });
      if (!pair && at.server !== card.staff[0].id) found.push({ k: 'note', s: at.server, say: '서버와 화면을 한 곳에서 **차례로** 했어. 한 박자 더 걸렸을 뿐 사고는 아니야. 작은 기능이면 이게 더 편해.' });
      beats.push({ on: ['find'], out: [[at.find, at.plan, at.find === 'sub' ? '📝 요약' : '📄 긴 기록']] });
      beats.push({ on: ['plan'], out: [[at.plan, at.server, '📄 PLAN.md'], [at.plan, at.screen, '📄 PLAN.md']] });
      if (pair) beats.push({ on: ['server', 'screen'], out: [[at.server, at.review, one ? '📒 HANDOFF.md' : '📒 HANDOFF-서버.md'], [at.screen, at.review, '📒 HANDOFF-화면.md']] });   // 동시에 일하면 같은 파일에 쓰지 않게 따로
      else { beats.push({ on: ['server'], out: [] }); beats.push({ on: ['screen'], out: [[at.screen, at.review, '📒 HANDOFF.md']] }); }
      beats.push({ on: ['review'], out: [[at.review, 'me', '✅ 결과']] });
      draw();
      var top = q('.sm-out').getBoundingClientRect().top;
      if (top < 60 || top > 200) window.scrollBy({ top: top - 70, behavior: calm ? 'auto' : 'smooth' });

      var i = 0;
      (function step() {
        if (!el.isConnected) { running = false; return; }
        if (i >= beats.length) return end(found, beats.length);
        var b = beats[i++];
        cap = b.on.map(function (id) { return name(at[id]) + ': ' + job(id).doing; }).join(' / ');
        b.on.forEach(function (id) {
          var s = at[id]; load[s] = (s === 'sub' ? 0 : load[s] || 0) + job(id).load;   // 서브에이전트는 부를 때마다 새 책상
          if (load[s] > 100) {
            load[s] = 45; cap += '. **책상이 넘쳐서 앞 대화를 요약했어!**';
            found.push({ k: 'bad', s: s, say: name(s) + ' 책상이 넘쳤어. 앞 대화가 요약되면서 처음에 한 **자세한 부탁**이 빠질 수 있어.' });
          }
        });
        draw();
        b.on.forEach(function (id) { node(at[id]).classList.add('busy'); });
        setTimeout(function () {
          if (!el.isConnected) return;
          var seen = {};
          b.out.forEach(function (f, n) { var k = f[0] + f[1]; if (!seen[k]) fly(f[0], f[1], f[2], n); seen[k] = 1; });
          setTimeout(step, b.out.some(function (f) { return f[0] !== f[1]; }) ? 1250 : 350);
        }, 1000);
      })();
    }
    function end(found, beats) {
      running = false; report = found; report.beats = beats;
      var clean = !found.some(function (r) { return r.k === 'bad'; });
      if (card.jobs.every(function (j) { return at[j.id] === card.staff[0].id; })) did.all = 1;
      if (clean) { did.clean = 1; if (at.server !== at.screen) did.par = 1; }
      draw();
      if (!finished && did.all && did.clean && did.par) { finished = true; CC.confetti(q('.vs-task')); ctx.done({ xp: 25 }); }
    }

    function pick(id) { picked = picked === id ? null : id; draw(); }
    function put(id, s) { at[id] = s; picked = null; report = null; load = {}; draw(); }
    function press(t) {
      if (running) return;
      var b = t.closest('button'), j = t.closest('[data-j]'), s = t.closest('[data-s]');
      if (b) {
        var a = b.getAttribute('data-a');
        if (a === 'run') run();
        else if (a === 'all') { card.jobs.forEach(function (x) { at[x.id] = card.staff[0].id; }); picked = null; report = null; load = {}; draw(); }
        else if (a === 'reset') { at = {}; picked = null; report = null; load = {}; draw(); }
      } else if (picked && s && at[picked] !== s.getAttribute('data-s')) put(picked, s.getAttribute('data-s'));
      else if (j) pick(j.getAttribute('data-j'));
    }
    el.addEventListener('click', function (e) { press(e.target); });
    el.addEventListener('keydown', function (e) {
      if ((e.key !== 'Enter' && e.key !== ' ') || !e.target.matches('.sm-job,.sm-node')) return;
      e.preventDefault(); press(e.target);
      var f = picked ? q('[data-j="' + picked + '"]') : q('.sm-tray .sm-job') || q('[data-a="run"]'); if (f) f.focus();
    });
    el.addEventListener('dragstart', function (e) {
      var j = e.target.closest && e.target.closest('[data-j]'); if (!j || running) { e.preventDefault(); return; }
      e.dataTransfer.setData('text/plain', j.getAttribute('data-j')); e.dataTransfer.effectAllowed = 'move';
    });
    el.addEventListener('dragover', function (e) {
      var s = e.target.closest('[data-s]'); if (!s || running) return;
      e.preventDefault(); el.querySelectorAll('.over').forEach(function (x) { if (x !== s) x.classList.remove('over'); }); s.classList.add('over');
    });
    el.addEventListener('dragleave', function (e) { var s = e.target.closest('[data-s]'); if (s && !s.contains(e.relatedTarget)) s.classList.remove('over'); });
    el.addEventListener('drop', function (e) {
      var s = e.target.closest('[data-s]'), id = e.dataTransfer.getData('text/plain');
      if (!s || running) return;
      e.preventDefault(); if (job(id)) put(id, s.getAttribute('data-s'));
    });
    draw();
    return el;
  };

  /* =========================================================
     한 방 vs 세 방 책상 비교 (카드 type 'desklab')
     card.rule  = 처음에 정한 약속
     card.jobs  = [{ t:'할 일', load, room:'pm|ui|srv' }]   마지막 할 일은 약속을 기억해야 하는 일(ask: true)
     막대는 연습용으로 정한 값
     ========================================================= */
  CC.cards.desklab = function (card, ctx) {
    var step = 0, file = 'no', did = {}, finished = false, old = {}, N = card.jobs.length;
    var ROOMS = [['pm', '총괄'], ['ui', '화면'], ['srv', '서버']];
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="dk-set"></div><div class="cr-btn dk-act"></div><div class="dk" aria-live="polite"></div></div>');
    var q = function (s) { return el.querySelector(s); };

    // 일을 하나씩 쌓아 책상 상태를 계산. 넘치면 앞의 것들이 요약 한 줄로 접힌다
    function desk(list) {
      var d = { v: 0, items: [], cut: false };
      list.forEach(function (j) {
        if (d.v + j.load > 100) { d.items = [{ t: '요약: 앞에서 한 일 ' + d.items.length + '가지', sum: 1 }]; d.v = 25; d.cut = true; }
        d.v += j.load; d.items.push(j);
      });
      return d;
    }
    function lines(d) {
      return '<ul>' + d.items.map(function (x, k) {
        var old = d.items.length - 1 - k;
        return '<li class="' + (x.sum ? 'sum' : d.v > 75 && old > 1 ? 'dim' : '') + '">' + CC.mdInline(x.t) + '</li>';
      }).join('') + '</ul>';
    }
    function draw() {
      var on = file === 'yes', now = card.jobs.slice(0, step), last = step === N;
      if (last) did[file] = 1;
      var all = did.no && did.yes;
      q('.vs-task').innerHTML = all
        ? '<div class="vs-goal">비교 끝!</div><p>' + CC.mdInline(card.done || '') + '</p>'
        : '<div class="vs-count">할 일 ' + (did.no ? 2 : 1) + ' / 2</div><div class="vs-goal">' + CC.mdInline(did.no ? '이번에는 약속을 **CLAUDE.md 에 적고** 다시 시켜 보기' : '약속을 **말로만** 하고 일 ' + N + '가지 시켜 보기') + '</div><p>' +
          (did.no ? '바로 아래에서 "CLAUDE.md 에 적기" 를 누르고 처음부터 해 봐.' : '왼쪽은 방 하나, 오른쪽은 방 셋이야. 같은 일을 똑같이 시켜.') + '</p>';
      q('.vs-task').classList.toggle('ok', !!all);
      q('.dk-set').innerHTML = '<div class="cr-seg" role="group" aria-label="약속을 남기는 방법">' + [['no', '말로만 하기'], ['yes', 'CLAUDE.md 에 적기']].map(function (o) { return '<button type="button" data-f="' + o[0] + '" aria-pressed="' + (file === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>';
      q('.dk-act').innerHTML = (last ? '<button type="button" class="btn" data-r="1">다시 하기</button>' : '<button type="button" class="btn primary" data-n="1">' + (step ? '다음 일 시키기' : '첫 번째 일 시키기') + '</button>') + '<span>' + step + ' / ' + N + '</span>';
      var one = desk(now), three = ROOMS.map(function (r) { return desk(now.filter(function (j) { return j.room === r[0]; })); });
      function ans(name) {
        if (!last) return '';
        return on ? '<p class="ok">"CLAUDE.md 를 보니 초록이네요. 초록으로 만들었어요."</p>'
          : '<p class="no">' + (name === 'one' ? '"무슨 색으로 정하셨죠?" 요약되면서 색 이야기가 빠졌어. 늘 그런 건 아니지만 생길 수 있어.' : '"무슨 색이요?" 색은 총괄 방에서 정해서 화면 방은 못 들었어.') + '</p>';
      }
      q('.dk').innerHTML = '<div class="dk-col"><h3>방 하나</h3><div class="dk-room"><b>버디챗</b>' + bar('one', one.v, old) + lines(one) + '</div>' + ans('one') + '<small>내가 챙길 방 1개</small></div>' +
        '<div class="dk-col"><h3>방 셋</h3>' + ROOMS.map(function (r, k) { return '<div class="dk-room"><b>' + r[1] + '</b>' + bar(r[0], three[k].v, old) + lines(three[k]) + '</div>'; }).join('') + ans('three') + '<small>내가 챙길 방 3개</small></div>';
      grow(el, old);
      if (all && !finished) { finished = true; CC.confetti(q('.vs-task')); ctx.done({ xp: 20 }); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-n')) step++;
      else if (b.hasAttribute('data-r')) step = 0;
      else if (b.hasAttribute('data-f')) { file = b.getAttribute('data-f'); step = 0; }
      else return;
      draw();
      var f = q(b.hasAttribute('data-f') ? '[data-f="' + file + '"]' : '.dk-act button'); if (f) f.focus({ preventScroll: true });
    });
    draw();
    return el;
  };
})();
