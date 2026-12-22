/* =========================================================
   두 방이 같은 파일을 고치면 (카드 type 'crashlab')
   작업 자리(같은 폴더 / worktree)와 부탁(다른 줄 / 같은 줄)을 고르고 돌려 본다.
   합쳐지는 결과와 CONFLICT 문구는 진짜 git 으로 해 본 그대로 (2026-12-22).
   같은 폴더에서 덮어쓰는 장면은 "일어날 수 있는 일"을 보여 주는 것 (늘 그렇지는 않음)
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;
  var BASE = ['buttonColor: "blue"', 'appName: "BuddyChat"', 'language: "ko"', 'fontSize: 16', 'alertSound: "ding"'];
  var A = { name: '01-화면', i: 0, v: 'buttonColor: "green"', say: '버튼을 초록으로' };
  var B = { diff: { name: '02-알림', i: 4, v: 'alertSound: "bell"', say: '알림 소리를 bell로' }, same: { name: '02-알림', i: 0, v: 'buttonColor: "red"', say: '버튼을 빨강으로' } };
  function put(base, w) { var c = base.slice(); c[w.i] = w.v; return c; }

  CC.cards.crashlab = function (card, ctx) {
    var st = { place: 'one', ask: 'diff', phase: 'idle', pick: null }, did = {}, finished = false;
    var TASKS = [
      { id: 'lost', t: '두 방을 **같은 폴더**에서 동시에 시작해 보기', h: '아래에서 "같은 폴더" 를 고르고 시작을 눌러.' },
      { id: 'clean', t: '**worktree** 로 자리를 나누고 다시 해 보기', h: '작업 자리를 바꾸고 시작한 다음, 합치기까지.' },
      { id: 'solved', t: '이번에는 두 방에 **같은 줄**을 부탁해 보기', h: 'worktree 는 그대로 두고 부탁만 "같은 줄" 로 바꿔.' }
    ];
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="cr-set"></div><div class="cr-view"></div><div class="cr-say" aria-live="polite"></div></div>');
    var q = function (s) { return el.querySelector(s); };

    function file(title, lines, mark) {
      return '<div class="cr-file"><b>' + esc(title) + '</b><pre>' + lines.map(function (l, k) { return '<span class="' + (mark && mark[k] ? mark[k] : '') + '">' + esc(l) + '</span>'; }).join('') + '</pre></div>';
    }
    function m(i, c, j, d) { var o = {}; o[i] = c; if (j !== undefined) o[j] = d; return o; }
    function seg(key, opts) { return '<div class="cr-seg" role="group">' + opts.map(function (o) { return '<button type="button" data-k="' + key + '" data-v="' + o[0] + '" aria-pressed="' + (st[key] === o[0]) + '">' + o[1] + '</button>'; }).join('') + '</div>'; }

    function draw() {
      var b = B[st.ask], wt = st.place === 'two', view, say = '', btn = '';
      var left = TASKS.filter(function (t) { return !did[t.id]; });
      if (!left.length && !finished) finished = 'now';
      q('.vs-task').innerHTML = left.length
        ? '<div class="vs-count">할 일 ' + (TASKS.length - left.length + 1) + ' / ' + TASKS.length + '</div><div class="vs-goal">' + CC.mdInline(left[0].t) + '</div><p>' + CC.mdInline(left[0].h) + '</p>'
        : '<div class="vs-goal">세 가지 다 겪어 봤어!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !left.length);
      q('.cr-set').innerHTML = '<div><small>작업 자리</small>' + seg('place', [['one', '같은 폴더'], ['two', 'worktree 두 개']]) + '</div><div><small>두 방에 시킨 일</small>' + seg('ask', [['diff', '다른 줄'], ['same', '같은 줄']]) + '</div>';

      if (st.phase === 'idle') {
        view = file('settings.js', BASE);
        say = '**' + A.name + '** 방에는 "' + A.say + '", **' + b.name + '** 방에는 "' + b.say + '" 를 부탁할 거야.';
        btn = '<button type="button" class="btn primary" data-a="run">두 방 동시에 시작</button>';
      } else if (!wt) {
        view = file('settings.js (방 두 개가 같이 씀)', put(BASE, b), st.ask === 'diff' ? m(0, 'del', 4, 'add') : m(0, 'add'));
        say = '**' + A.name + '** 방이 초록으로 바꿨는데, 옛날 내용을 들고 있던 **' + b.name + '** 방이 **통째로 덮어썼어.** 초록 버튼이 사라졌는데 아무도 안 알려 줘! 늘 이렇지는 않아도, 언제든 생길 수 있는 일이야.';
      } else if (st.phase === 'ran') {
        view = file(A.name + ' 방의 폴더', put(BASE, A), m(0, 'add')) + file(b.name + ' 방의 폴더', put(BASE, b), m(b.i, 'add'));
        say = '각자 **자기 폴더**에서 고쳐서 아무도 안 부딪혔어. 이제 두 결과를 하나로 합치자.';
        btn = '<button type="button" class="btn primary" data-a="merge">합치기</button>';
      } else if (st.phase === 'conflict') {
        view = file('settings.js', ['<<<<<<< HEAD', A.v, '=======', b.v, '>>>>>>> alert'].concat(BASE.slice(1)), { 0: 'mk', 1: 'add', 2: 'mk', 3: 'del', 4: 'mk' });
        say = '`CONFLICT (content): Merge conflict in settings.js`\n\n같은 줄이 서로 달라서 git이 **멈추고 물어봐.** 몰래 덮어쓰지 않는 게 핵심이야. 어느 쪽으로 할래?';
        btn = '<button type="button" class="btn" data-a="pick" data-w="a">초록으로</button><button type="button" class="btn" data-a="pick" data-w="b">빨강으로</button>';
      } else {
        var res = st.ask === 'diff' ? put(put(BASE, A), b) : put(BASE, st.pick === 'a' ? A : b);
        view = file('settings.js (합친 결과)', res, st.ask === 'diff' ? m(0, 'add', 4, 'add') : m(0, 'add'));
        say = st.ask === 'diff' ? '초록 버튼도, 새 알림 소리도 **둘 다 살았어.** 같은 파일이라도 다른 줄이면 git이 알아서 합쳐.' : '네가 고른 색으로 정리됐어. 진짜로는 Claude에게 "**충돌이 났어. 초록으로 정리해 줘**" 라고 하면 돼.';
      }
      if (st.phase !== 'idle') btn += '<button type="button" class="btn ghost" data-a="reset">처음부터</button>';
      q('.cr-view').innerHTML = view;
      q('.cr-say').innerHTML = CC.md(say) + '<div class="cr-btn">' + btn + '</div>';
      if (finished === 'now') { finished = true; CC.confetti(q('.vs-task')); ctx.done({ xp: 20 }); }
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a'), k = b.getAttribute('data-k');
      if (k) { st[k] = b.getAttribute('data-v'); st.phase = 'idle'; }
      else if (a === 'run') { st.phase = 'ran'; if (st.place === 'one') did.lost = 1; }
      else if (a === 'merge') { if (st.ask === 'same') st.phase = 'conflict'; else { st.phase = 'merged'; did.clean = 1; } }
      else if (a === 'pick') { st.pick = b.getAttribute('data-w'); st.phase = 'merged'; did.solved = 1; }
      else if (a === 'reset') st.phase = 'idle';
      else return;
      draw();
    });
    draw();
    return el;
  };
})();
