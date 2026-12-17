/* =========================================================
   레슨 카드 종류별 화면
   모든 카드는 "행동 1개 이상" — 행동을 끝내면 ctx.done() 을 불러 [다음] 버튼을 연다.
   ctx = { done(opts), goto(i), lesson, idx, isDone }
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var md = function (s) { return CC.md(s); };

  function head(card) {
    return (card.kicker ? '<div class="kicker">' + CC.esc(card.kicker) + '</div>' : '') +
      (card.title ? '<h2>' + CC.mdInline(card.title) + '</h2>' : '') +
      (card.body ? '<div class="body">' + md(card.body) + '</div>' : '');
  }
  function flipEl(frontHtml, backHtml, extraCls) {
    var el = CC.el('<div class="flip ' + (extraCls || '') + '" tabindex="0" role="button" aria-label="카드 뒤집기">' +
      '<div class="flip-inner"><div class="flip-face flip-front">' + frontHtml + '</div>' +
      '<div class="flip-face flip-back">' + backHtml + '</div></div></div>');
    function toggle(e) { if (e && e.target.closest('.term, a, .copy-btn')) return; el.classList.toggle('flipped'); el.dispatchEvent(new CustomEvent('flipped')); }
    el.addEventListener('click', toggle);
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); toggle(); } });
    return el;
  }
  CC.flipEl = flipEl;

  CC.cards = {
    /* 뒤집기 카드 */
    reveal: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '</div>');
      var f = flipEl(CC.esc(card.front) + '<span class="tap">👆 눌러서 뒤집기</span>', md(card.back));
      f.addEventListener('flipped', function () { ctx.done(); });
      el.appendChild(f);
      return el;
    },

    /* 같은 일 두 가지 방법: 탐색기(GUI) vs 터미널(CLI) */
    twin: function (card, ctx) {
      var os = (CC.store.get().termOs) || 'win', win = os === 'win';
      var fs = new CC.VFS(), projects = ['Users', 'me', 'projects'];
      var guiDone = false, cliDone = false;
      var el = CC.el('<div>' + head(card) +
        '<div class="twin">' +
        '<div><div class="twin-label">🖱️ GUI — ' + (win ? '파일 탐색기' : 'Finder') + '</div>' +
        '<div class="explorer"><div class="ex-bar">📁 <span class="ex-path"></span></div>' +
        '<div class="ex-tools"><button type="button" class="btn sm primary new-folder">＋ 새 폴더</button></div>' +
        '<div class="ex-grid"></div></div></div>' +
        '<div><div class="twin-label">⌨️ CLI — ' + (win ? 'PowerShell' : '터미널') + '</div><div class="tsim"></div></div>' +
        '</div>' +
        '<div class="os-note"><div class="st-gui"><b>GUI</b>⬜ 버튼으로 폴더 만들기</div><div class="st-cli"><b>CLI</b>⬜ <code>mkdir report</code> 치기</div></div>' +
        '<div class="twin-done"></div></div>');

      var grid = el.querySelector('.ex-grid');
      el.querySelector('.ex-path').textContent = win ? CC.paths.winPath(projects) : CC.paths.macPath(projects);
      function renderEx() {
        var node = fs.find(projects), ks = Object.keys(node.children);
        grid.innerHTML = ks.length ? ks.map(function (k) {
          var fresh = fs.isFresh(projects.concat(k).join('/'));
          return '<div class="ex-item' + (fresh ? ' fresh' : '') + '"><span class="ic">' + (node.children[k].type === 'dir' ? '📁' : '📄') + '</span>' + CC.esc(k) + '</div>';
        }).join('') : '<div class="ex-empty">텅 비었어. 폴더를 만들어 봐!</div>';
      }
      fs.on(renderEx); renderEx();

      function check() {
        el.querySelector('.st-gui').innerHTML = '<b>GUI</b>' + (guiDone ? '✅' : '⬜') + ' 버튼으로 폴더 만들기';
        el.querySelector('.st-cli').innerHTML = '<b>CLI</b>' + (cliDone ? '✅' : '⬜') + ' <code>mkdir report</code> 치기';
        if (guiDone && cliDone && !el.querySelector('.twin-done').innerHTML) {
          el.querySelector('.twin-done').innerHTML = '<div class="feedback good"><div class="ftitle">같은 결과, 다른 방법!</div>' +
            md('GUI는 눈으로 찾아서 클릭, CLI는 이름만 알면 한 줄.\n\n그런데 눈치챘어? 버튼으로 만든 폴더 이름엔 **띄어쓰기**가 들어 있어. 이게 터미널에서 왜 골칫거리인지는 파트 3에서 알려줄게 😉') + '</div>';
          ctx.done();
        }
      }
      el.querySelector('.new-folder').addEventListener('click', function () {
        var base = win ? '새 폴더' : '무제 폴더', name = base, n = 2, node = fs.find(projects);
        while (fs.keyOf(node, name) != null) name = base + ' (' + (n++) + ')';
        fs.add(projects, name, { type: 'dir', children: {} });
        guiDone = true; check();
      });
      var sim = new CC.TerminalSim(el.querySelector('.tsim'), {
        fs: fs, startCwd: projects, hideTree: true, hideToolbar: true, os: os,
        onRun: function (s, last) { if (last.canon === 'mkdir' && last.ok) { cliDone = true; check(); } }
      });
      sim.hint('여기에 `mkdir report` 라고 치고 Enter!');
      return el;
    },

    /* 중간 퀴즈 */
    quiz: function (card, ctx) {
      var el = CC.el('<div><div class="quiz-badge">⚡ 중간 퀴즈</div><div class="qbox"></div></div>');
      CC.quiz.one(el.querySelector('.qbox'), card, {
        onCorrect: function () { ctx.done({ xp: 15 }); },
        onBack: function (i) { ctx.goto(i); }
      });
      return el;
    },

    /* 분류 게임 */
    sort: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="sg"></div></div>');
      CC.sortGame(el.querySelector('.sg'), { buckets: card.buckets, items: card.items, done: card.done, onDone: function () { ctx.done(); } });
      return el;
    },

    /* 여러 장 뒤집기 */
    tiles: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="tiles"></div>' + (card.after ? '<div class="callout" style="margin-top:14px">' + md(card.after) + '</div>' : '') + '</div>');
      var opened = {};
      card.tiles.forEach(function (t, i) {
        var f = flipEl('<span class="temoji">' + t.emoji + '</span>' + CC.esc(t.name) + (t.ribbon ? '<span class="ribbon">' + CC.esc(t.ribbon) + '</span>' : '') + '<span class="tap">👆 눌러서 열기</span>',
          '<strong>' + CC.esc(t.name) + '</strong>' + md(t.back), 'tile' + (t.rec ? ' rec' : ''));
        f.addEventListener('flipped', function () {
          opened[i] = true;
          if (Object.keys(opened).length === card.tiles.length) ctx.done();
        });
        el.querySelector('.tiles').appendChild(f);
      });
      return el;
    },

    /* 가짜 터미널 + 미션 */
    terminal: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="tsim"></div></div>');
      new CC.TerminalSim(el.querySelector('.tsim'), { missions: card.missions, onAllDone: function () { ctx.done({ xp: 20 }); } });
      return el;
    },

    /* 경로 만들기 */
    path: function (card, ctx) {
      var os = CC.store.get().termOs || 'win';
      var nodes = [
        { label: os === 'win' ? 'C:' : '/', note: '맨 꼭대기', segs: [], d: 0 },
        { label: 'Users', segs: ['Users'], d: 1 },
        { label: 'me', note: '홈 = ~', segs: ['Users', 'me'], d: 2 },
        { label: 'Desktop', segs: ['Users', 'me', 'Desktop'], d: 3 },
        { label: 'Documents', segs: ['Users', 'me', 'Documents'], d: 3 },
        { label: 'projects', segs: ['Users', 'me', 'projects'], d: 3 },
        { label: 'my-app', segs: ['Users', 'me', 'projects', 'my-app'], d: 4, target: true }
      ];
      var el = CC.el('<div>' + head(card) +
        '<div class="pathlab"><div class="ptree"></div><div class="paths"></div></div>' +
        '<div class="callout warn small" style="margin-top:12px">⌨️ 한국 키보드에서 <code>\\</code>(역슬래시)는 Enter 키 근처의 <strong>₩</strong> 키야. 화면 글꼴에 따라 \\ 가 ₩ 로 보이기도 해.</div>' +
        '<div class="chal-wrap"></div></div>');
      var tree = el.querySelector('.ptree'), boxes = el.querySelector('.paths'), chal = el.querySelector('.chal-wrap');
      var step1 = false, solved = {};

      function sepWrap(str, sep) { return CC.esc(str).split(CC.esc(sep)).join('<span class="sep">' + CC.esc(sep) + '</span>'); }
      function show(n) {
        var under = n.segs.length >= 2 && n.segs[0] === 'Users' && n.segs[1] === 'me';
        var rest = n.segs.slice(2);
        var w = 'C:\\' + n.segs.join('\\'), m = '/' + n.segs.join('/');
        boxes.innerHTML =
          '<div class="pathbox"><span class="lbl">🪟 윈도우 절대경로</span>' + sepWrap(w, '\\') + '</div>' +
          '<div class="pathbox"><span class="lbl">🍎 맥 절대경로</span>' + sepWrap(m, '/') + '</div>' +
          (under ? '<div class="pathbox"><span class="lbl">🏠 홈 별명(~)으로 줄이면 — 윈도우 PowerShell·맥 둘 다 OK</span><span class="tilde">~</span>' + (rest.length ? sepWrap('/' + rest.join('/'), '/') : '') + '</div>' : '') +
          '<div class="small muted">' + (n.target ? '🎯 이게 my-app의 <strong>절대경로</strong>야. 어디서 봐도 같은 곳을 가리켜.' : '👉 my-app(노란 점선)까지 눌러봐.') + '</div>';
        tree.querySelectorAll('button').forEach(function (b, i) { b.classList.toggle('on', nodes[i] === n); });
        if (n.target && !step1) { step1 = true; tree.querySelector('.target').classList.remove('target'); renderChallenges(); }
      }
      nodes.forEach(function (n) {
        var b = CC.el('<button type="button" class="' + (n.target ? 'target' : '') + '" style="padding-left:' + (8 + n.d * 16) + 'px">📁 ' + CC.esc(n.label) +
          (n.note ? ' <span class="chip" style="margin-left:4px">' + CC.esc(n.note) + '</span>' : '') + '</button>');
        b.addEventListener('click', function () { show(n); });
        tree.appendChild(b);
      });
      show(nodes[0]);

      var CH = [
        { q: '지금 **projects** 폴더 안에 있어. my-app으로 가려면 `cd` 뒤에 뭘 쳐? ([[relpath]])', ok: ['my-app', './my-app', '.\\my-app', 'my-app/', 'my-app\\'],
          wrong: function (v) { return /^[a-z]:|^\/|^~/i.test(v) ? '그건 **절대경로**(또는 홈 기준)야. 그래도 가긴 가! 하지만 상대경로는 "지금 위치 기준"이라 훨씬 짧아.' : '힌트: projects 바로 안에 my-app이 있어. 이름만 쳐도 돼.'; },
          praise: '정답! 지금 위치 기준이니까 이름만 쓰면 돼. (`.\\my-app` 처럼 앞에 . 을 붙여도 같은 뜻)' },
        { q: '이번엔 **my-app** 안이야. 한 칸 위(projects)로 돌아가려면 `cd` 뒤에 뭘 쳐? ([[dot]])', ok: ['..', '../', '..\\'],
          wrong: function () { return '힌트: "한 칸 위"를 뜻하는 기호는 **점 두 개**야.'; },
          praise: '정답! `cd ..` = 한 칸 위로. 터미널에서 제일 많이 치게 될 명령 중 하나야.' }
      ];
      function renderChallenges() {
        chal.innerHTML = CH.map(function (c, i) {
          return '<div class="challenge" data-i="' + i + '"><div class="body">' + md(c.q) + '</div>' +
            '<div class="crow"><input type="text" placeholder="여기에 입력" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="답 입력"><button type="button" class="btn sm primary ok-btn">확인</button></div><div class="cmsg"></div></div>';
        }).join('');
        chal.querySelectorAll('.challenge').forEach(function (box) {
          var i = +box.getAttribute('data-i'), c = CH[i], inp = box.querySelector('input'), msg = box.querySelector('.cmsg');
          function submit() {
            var v = inp.value.trim();
            if (!v) return;
            var clean = v.replace(/^cd\s+/i, '');
            if (c.ok.indexOf(clean.toLowerCase()) >= 0) {
              box.classList.add('ok'); msg.innerHTML = '✅ ' + CC.mdInline(c.praise); inp.disabled = true; box.querySelector('.ok-btn').disabled = true;
              solved[i] = true; CC.confetti(box);
              if (Object.keys(solved).length === CH.length) ctx.done();
            } else { msg.innerHTML = '🤔 ' + CC.mdInline(c.wrong(clean)); inp.select(); }
          }
          box.querySelector('.ok-btn').addEventListener('click', submit);
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
        });
      }
      return el;
    },

    /* 보스 퀴즈 */
    boss: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="qbox"></div></div>');
      CC.quiz.boss(el.querySelector('.qbox'), card, { onPass: function () { ctx.done({ xp: 50, boss: true }); } });
      return el;
    }
  };
})();
