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
      var f = flipEl(CC.esc(card.front) + '<span class="tap">👆 눌러서 뒤집기</span>', md(card.back), 'flip-fit');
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

    /* 질문 다듬기: 상황을 읽고 부탁을 직접 쓴다. 조각(어디, 지금, 바라는 모습…)이 들어가면 불이 켜지고 택시가 움직인다
       rounds: [{ scene:'상황 설명', start:'처음 적혀 있는 허술한 부탁', ok:'다 갖췄을 때 Claude의 답',
         checks:[{ label:'어디', re:/채팅방/ (또는 배열 = 전부 맞아야), miss:'빠졌을 때 Claude가 짐작한 결과', add:'조각 예시 문장' }] }]
       낱말만 보고 판단하는 연습용이라, 뜻이 통해도 불이 안 켜질 수 있다 */
    promptlab: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="plab"></div></div>'), box = el.querySelector('.plab'), n = 0;
      function hit(c, v) { return [].concat(c.re).every(function (r) { return r.test(v); }); }
      function round() {
        var r = card.rounds[n], sent = 0;
        box.innerHTML = '<div class="pl-scene"><b>상황' + (card.rounds.length > 1 ? ' ' + (n + 1) + ' / ' + card.rounds.length : '') + '</b>' + md(r.scene) + '</div>' +
          '<div class="pl-road" aria-hidden="true"><span class="pl-cab">🚕</span><span class="pl-goal">🏁</span></div>' +
          '<textarea rows="4" aria-label="Claude에게 할 부탁" spellcheck="false"></textarea>' +
          '<ul class="pl-lights">' + r.checks.map(function (c) { return '<li><span class="pl-dot"></span>' + CC.esc(c.label) + '</li>'; }).join('') + '</ul>' +
          '<button type="button" class="btn primary pl-send">Claude에게 보내기</button><div class="pl-reply" aria-live="polite"></div><div class="pl-adds"></div>';
        var ta = box.querySelector('textarea'), rep = box.querySelector('.pl-reply'), adds = box.querySelector('.pl-adds'), send = box.querySelector('.pl-send'), lis = box.querySelectorAll('.pl-lights li');
        ta.value = r.start || '';
        function look() {
          var on = r.checks.map(function (c, i) { var h = hit(c, ta.value); lis[i].classList.toggle('on', h); return h; });
          var k = on.filter(Boolean).length;
          box.querySelector('.pl-cab').style.left = (k / on.length * 86) + '%';
          return on;
        }
        function chips(on) {
          adds.innerHTML = '<p>막히면 빠진 조각을 눌러서 넣어 봐.</p>' + r.checks.map(function (c, i) { return on[i] ? '' : '<button type="button" class="btn sm" data-i="' + i + '">' + CC.esc(c.label) + ' 넣기</button>'; }).join('');
        }
        ta.addEventListener('input', function () { var on = look(); if (adds.innerHTML) { if (on.indexOf(false) < 0) adds.innerHTML = ''; else chips(on); } });
        adds.addEventListener('click', function (e) {
          var b = e.target.closest('button'); if (!b) return;
          ta.value = ta.value.replace(/\s+$/, '') + (ta.value.trim() ? (/[.!?]\s*$/.test(ta.value) ? ' ' : '. ') : '') + r.checks[+b.getAttribute('data-i')].add;
          var on = look(); if (on.indexOf(false) < 0) adds.innerHTML = ''; else chips(on);
        });
        send.addEventListener('click', function () {
          if (!ta.value.trim()) { rep.innerHTML = '<p>아직 빈 칸이야. 한 줄만 써 봐.</p>'; ta.focus(); return; }
          var on = look(), miss = r.checks.filter(function (c, i) { return !on[i]; }); sent++;
          if (miss.length) {
            rep.innerHTML = '<p><b>Claude</b> 몰라서 짐작한 게 ' + miss.length + '개 있어요.</p><ul>' + miss.map(function (c) { return '<li>' + CC.mdInline(c.miss) + '</li>'; }).join('') + '</ul>';
            chips(on); return;
          }
          var last = n === card.rounds.length - 1;
          rep.innerHTML = '<p><b>Claude</b> ' + CC.mdInline(r.ok) + '</p><p class="pl-win">' + (sent === 1 ? '한 번에 도착!' : sent + '번 만에 도착! 다음엔 한 번에 가 보자.') + '</p>' + (last ? (card.done ? '<p>' + CC.mdInline(card.done) + '</p>' : '') : '<button type="button" class="btn primary pl-next">다음 상황</button>');
          adds.innerHTML = ''; ta.readOnly = true; send.hidden = true; CC.confetti(rep);
          if (last) ctx.done(); else rep.querySelector('.pl-next').addEventListener('click', function () { n++; round(); });
        });
        look();
      }
      round();
      return el;
    },

    /* 비밀 찾기: 코드·대화 줄을 눌러서 비밀(키·비밀번호)이 든 줄을 전부 찾으면 통과
       file: '파일 이름 (위에 표시)'
       noun: '비밀' 대신 셀 이름 (예: '허점'), icon: 찾았을 때 그림 (기본 🔑)
       lines: [{ t:'코드 한 줄', bad:true, why:'왜 위험한지' }, { t:'...', why:'왜 괜찮은지 (선택)' }] */
    spot: function (card, ctx) {
      var total = card.lines.filter(function (l) { return l.bad; }).length, found = {};
      var el = CC.el('<div>' + head(card) + '<div class="spot' + (card.good ? ' good' : '') + '"><div class="spot-bar"><span>' + CC.esc(card.file || '') + '</span><span class="spot-count"></span></div><ol class="spot-lines"></ol><div class="spot-why" aria-live="polite"></div></div></div>');
      var ol = el.querySelector('.spot-lines'), why = el.querySelector('.spot-why'), cnt = el.querySelector('.spot-count');
      ol.innerHTML = card.lines.map(function (l, i) { return '<li><button type="button" data-i="' + i + '"><code>' + (l.t ? CC.esc(l.t) : '&nbsp;') + '</code></button></li>'; }).join('');
      function count() { var n = Object.keys(found).length; cnt.textContent = (card.noun || '비밀') + ' ' + total + '개 중 ' + n + '개 찾음'; if (n === total) { why.innerHTML += '<p class="spot-done">' + CC.mdInline(card.done || '다 찾았어!') + '</p>'; ctx.done(); } }
      ol.addEventListener('click', function (e) {
        var b = e.target.closest('button'); if (!b) return;
        var i = +b.getAttribute('data-i'), l = card.lines[i];
        if (l.bad) {
          if (found[i]) return;
          found[i] = true; b.classList.add('hit');
          why.innerHTML = '<p class="spot-bad">' + (card.icon || '🔑') + ' ' + CC.mdInline(l.why || '비밀이 들어 있어!') + '</p>';
          count();
        } else {
          b.classList.remove('miss'); void b.offsetWidth; b.classList.add('miss');
          why.innerHTML = '<p>' + (card.good ? '' : '👍 ') + CC.mdInline(l.why || '이 줄은 괜찮아.') + '</p>';
        }
      });
      count();
      return el;
    },

    /* 모드 다이얼: 모드를 고르면 행동별로 "바로 함 / 물어봄 / 검사 / 막음"이 바뀐다
       modes:   [{ id:'default', name:'Manual', keys:1, sub:'한 줄 설명' }]
       actions: [{ text:'파일 읽기', s:{ default:'ok', acceptEdits:'ask', ... }, note:{ plan:'짧은 덧말' } }]
       상태: ok(바로 해) · ask(물어봐) · guard(안전 검사 후) · wait(계획 승인 후) · block(막아) · warn(그냥 해, 위험) */
    modes: function (card, ctx) {
      var ST = { ok: ['🟢', '바로 해'], ask: ['✋', '물어봐'], guard: ['🛡️', '검사 후 실행'], wait: ['⏸', '계획 승인 후'], block: ['🛑', '막아'], warn: ['⚠️', '그냥 해'] };
      var el = CC.el('<div>' + head(card) + '<div class="mdial"><div class="mdial-pick" role="group" aria-label="권한 모드 고르기"></div><div class="mdial-info"></div><ul class="mdial-list"></ul><div class="mdial-left small muted"></div></div></div>');
      var pick = el.querySelector('.mdial-pick'), info = el.querySelector('.mdial-info'), list = el.querySelector('.mdial-list'), left = el.querySelector('.mdial-left'), seen = {};
      pick.innerHTML = card.modes.map(function (m) { return '<button type="button" data-m="' + m.id + '">' + CC.esc(m.name) + '</button>'; }).join('');
      function show(id) {
        var m = card.modes.filter(function (x) { return x.id === id; })[0];
        seen[id] = true;
        pick.querySelectorAll('button').forEach(function (b) { var on = b.getAttribute('data-m') === id; b.classList.toggle('on', on); b.classList.toggle('seen', !!seen[b.getAttribute('data-m')]); b.setAttribute('aria-pressed', on); });
        info.innerHTML = '<div class="mdial-keys" aria-label="열쇠 ' + m.keys + '개">' + new Array(m.keys + 1).join('🔑') + '<span class="mdial-keys-off">' + new Array(6 - m.keys).join('🔑') + '</span></div><div class="mdial-sub">' + CC.mdInline(m.sub) + '</div>';
        list.innerHTML = card.actions.map(function (a) {
          var st = a.s[id], t = ST[st], note = a.note && a.note[id];
          return '<li class="mrow st-' + st + '"><span class="mact">' + CC.mdInline(a.text) + '</span><span class="mst">' + t[0] + ' ' + t[1] + (note ? '<small>' + CC.mdInline(note) + '</small>' : '') + '</span></li>';
        }).join('');
        var rest = card.modes.length - Object.keys(seen).length;
        left.textContent = rest ? '모드 ' + rest + '개를 더 눌러 봐.' : '다섯 모드 다 봤어! 열쇠가 늘수록 "바로 해"가 늘어나는 게 보이지?';
        if (!rest) ctx.done();
      }
      pick.addEventListener('click', function (e) { var b = e.target.closest('button'); if (b) show(b.getAttribute('data-m')); });
      show(card.modes[0].id);
      return el;
    },

    /* 가짜 터미널 + 미션
       card.seed  = 미리 깔아둘 파일 [{p:'projects/a.txt', c:'내용'}, {p:'projects/temp', dir:true}]  (홈 기준)
       card.start = 시작 폴더 (홈 기준, 예: 'projects')
       card.os    = 'win' | 'mac' 이면 그 OS로 고정
       card.panel = 'pkgs' 이면 폴더 그림 대신 "설치된 도구" 패널
       card.git = true 면 git 명령 흉내 (init·status·add·commit·log·diff·restore), card.gitSeed = { at:'projects/x', commits:['메모'] } 면 이미 세이브가 있는 상태로 시작
       card.machines = true 면 윈도우/맥 버튼이 '컴퓨터 2대'가 됨 (폴더 따로, card.seedMac), card.cloud = ['me/buddy-chat'] 은 GitHub 흉내 저장소 (push·pull·clone)
       card.planDemo = 허점 있는 계획서를 말로 다듬는 연습 (모양은 terminal.js 의 planDemo 설명)
       card.deskDemo = 대화가 쌓인 "책상"을 /compact · /clear 로 정리하는 연습 (모양은 terminal.js 의 deskDemo 설명)
       card.rewindDemo = /rewind 로 되돌리는 연습 + 앱 미리보기 (모양은 terminal.js 의 rewindDemo 설명)
       card.slashDemo = / 메뉴와 나만의 명령 만들기 연습 (모양은 terminal.js 의 slashDemo 설명)
       card.skillDemo = 설명 한 줄로 스킬이 켜지고 안 켜지는 연습 + Claude 책상 그림 (모양은 terminal.js 의 skillDemo 설명)
       card.hookDemo = .env 를 막는 훅과 알림 훅을 다는 연습 + 센서 현황판 (모양은 terminal.js 의 hookDemo 설명)
       card.cliDemo = claude 명령에 옵션을 붙이고 | 와 > 로 잇는 연습 + 대화 서랍 (모양은 terminal.js 의 cliDemo 설명)
       card.mcpDemo = claude mcp add/list/remove 와 /mcp 로그인, 쓸 때 허락 창 + 멀티탭 그림 (모양은 terminal.js 의 mcpDemo 설명)
       card.agentDemo = 서브에이전트에게 맡기고 보고서만 받는 연습 + 내 책상과 외주 직원 그림 (모양은 terminal.js 의 agentDemo 설명)
       card.pluginDemo = /plugin 으로 상자를 열어 보고 설치하고 쓰고 끄고 빼는 연습 + 설치한 상자 그림 (모양은 terminal.js 의 pluginDemo 설명)
       card.errDemo = true 면 고장 난 버디챗 서버를 켜 보며 에러를 읽고 고치는 연습 + 에러 진단표
       card.claude = true 면 claude 를 쳤을 때 Claude Code 대화 흉내 (켜기·말 걸기·/exit)
       card.pkg   = 처음부터 설치돼 있는 도구 { win:{installed:['git']}, mac:{brew:false} } */
    terminal: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="tsim"></div></div>');
      new CC.TerminalSim(el.querySelector('.tsim'), {
        missions: card.missions, seed: card.seed, lockOs: card.os, panel: card.panel, pkg: card.pkg, claudeSim: !!card.claude, planDemo: card.planDemo, deskDemo: card.deskDemo, rewindDemo: card.rewindDemo, slashDemo: card.slashDemo, skillDemo: card.skillDemo, hookDemo: card.hookDemo, cliDemo: card.cliDemo, mcpDemo: card.mcpDemo, agentDemo: card.agentDemo, pluginDemo: card.pluginDemo, errDemo: card.errDemo, gitSim: !!card.git, gitSeed: card.gitSeed, machines: !!card.machines, seedMac: card.seedMac, cloud: card.cloud,
        startCwd: card.start ? ['Users', 'me'].concat(card.start.split('/')) : null,
        onAllDone: function () { ctx.done({ xp: 20 }); }
      });
      return el;
    },

    /* 명령어 줄 펼치기: 줄을 눌러야 뜻·결과가 열린다. 윈도우/맥 전환 가능
       cmds: [{ win:'dir', mac:'ls', say:'뜻', also:{win:'ls · gci'}, out:{win:'…', mac:'…'}, tip:'…', danger:true }] */
    cmds: function (card, ctx) {
      var os = CC.store.get().termOs || 'win', opened = {};
      var el = CC.el('<div>' + head(card) +
        '<div class="cmd-os"><div class="seg" role="group" aria-label="운영체제 선택"><button type="button" data-os="win">🪟 Windows</button><button type="button" data-os="mac">🍎 Mac</button></div>' +
        '<span class="small muted">👆 줄을 하나씩 눌러서 열어 봐</span></div><div class="cmdlist"></div>' +
        (card.after ? '<div class="callout" style="margin-top:14px">' + md(card.after) + '</div>' : '') + '</div>');
      var list = el.querySelector('.cmdlist');
      // 문자열이면 공통, {win, mac} 이면 지금 OS 것만 (없으면 빈칸)
      function pick(v) { return v == null ? '' : typeof v === 'string' ? v : (v[os] || ''); }
      function render() {
        el.querySelectorAll('[data-os]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-os') === os); });
        list.innerHTML = card.cmds.map(function (c, i) {
          var o = opened[i], also = pick(c.also), out = pick(c.out), tip = pick(c.tip);
          return '<div class="cmdrow' + (o ? ' open' : '') + (c.danger ? ' danger' : '') + '" data-i="' + i + '" tabindex="0" role="button" aria-expanded="' + !!o + '">' +
            '<div class="cmdtop"><code class="big">' + CC.esc(pick(c)) + '</code><span class="say">' + (o ? CC.mdInline(c.say) : '❓ 무슨 뜻일까?') + '</span></div>' +
            (o ? '<div class="cmdmore">' +
              (out ? '<pre class="mini-term ' + os + '">' + CC.esc(out) + '</pre>' : '') +
              (also ? '<div class="small muted">같은 뜻: ' + CC.mdInline(also) + '</div>' : '') +
              (tip ? '<div class="small cmdtip">' + CC.mdInline(tip) + '</div>' : '') + '</div>' : '') +
            '</div>';
        }).join('');
      }
      function open(i) {
        if (opened[i]) return;
        opened[i] = true; render();
        if (Object.keys(opened).length === card.cmds.length) ctx.done();
      }
      list.addEventListener('click', function (e) { if (e.target.closest('.term')) return; var r = e.target.closest('.cmdrow'); if (r) open(+r.getAttribute('data-i')); });
      list.addEventListener('keydown', function (e) { var r = e.target.closest('.cmdrow'); if (r && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); open(+r.getAttribute('data-i')); } });
      el.querySelectorAll('[data-os]').forEach(function (b) {
        b.addEventListener('click', function () { os = b.getAttribute('data-os'); CC.store.set('termOs', os); render(); });
      });
      render();
      return el;
    },

    /* 짝맞추기: 왼쪽 하나 → 오른쪽 하나 누르기
       labels: ['🪟 윈도우', '🍎 맥'], pairs: [{a:'dir', b:'ls'}] */
    match: function (card, ctx) {
      var el = CC.el('<div>' + head(card) + '<div class="match"><div class="mcol" data-side="a"></div><div class="mcol" data-side="b"></div></div><div class="match-msg small"></div></div>');
      var colA = el.querySelector('[data-side="a"]'), colB = el.querySelector('[data-side="b"]'), msg = el.querySelector('.match-msg');
      var sel = null, left = card.pairs.length;
      function shuffle(arr) { var a = arr.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
      var idx = card.pairs.map(function (_, i) { return i; });
      colA.innerHTML = '<div class="mlab">' + CC.esc(card.labels[0]) + '</div>' + shuffle(idx).map(function (i) { return '<button type="button" class="mbtn" data-k="' + i + '" data-s="a"><code>' + CC.esc(card.pairs[i].a) + '</code></button>'; }).join('');
      colB.innerHTML = '<div class="mlab">' + CC.esc(card.labels[1]) + '</div>' + shuffle(idx).map(function (i) { return '<button type="button" class="mbtn" data-k="' + i + '" data-s="b"><code>' + CC.esc(card.pairs[i].b) + '</code></button>'; }).join('');
      el.querySelector('.match').addEventListener('click', function (e) {
        var b = e.target.closest('.mbtn');
        if (!b || b.classList.contains('matched')) return;
        if (!sel || sel.getAttribute('data-s') === b.getAttribute('data-s')) {
          if (sel) sel.classList.remove('armed');
          sel = b; b.classList.add('armed'); msg.textContent = '이제 반대쪽에서 짝을 골라!'; msg.className = 'match-msg small';
          return;
        }
        var a = sel; sel = null; a.classList.remove('armed');
        if (a.getAttribute('data-k') === b.getAttribute('data-k')) {
          a.classList.add('matched'); b.classList.add('matched'); a.disabled = b.disabled = true;
          var p = card.pairs[+b.getAttribute('data-k')];
          msg.innerHTML = '✅ ' + (p.why ? CC.mdInline(p.why) : '짝 성공!'); msg.className = 'match-msg small good';
          if (--left === 0) {
            msg.innerHTML = '🎉 ' + CC.mdInline(card.done || '전부 맞혔어!'); CC.confetti(el.querySelector('.match'));
            ctx.done();
          }
        } else {
          [a, b].forEach(function (x) { x.classList.remove('shake'); void x.offsetWidth; x.classList.add('shake'); });
          msg.textContent = '🤔 그 둘은 짝이 아니야. 다시!'; msg.className = 'match-msg small bad';
        }
      });
      return el;
    },

    /* 직접 쳐보기 퀴즈: 상황을 보고 명령어를 입력
       items: [{ q:'상황', win:['dir','ls'], mac:['ls'], hint:'…', praise:'…' }] */
    typein: function (card, ctx) {
      var os = CC.store.get().termOs || 'win', solved = {};
      var el = CC.el('<div>' + head(card) +
        '<div class="cmd-os"><div class="seg" role="group" aria-label="운영체제 선택"><button type="button" data-os="win">🪟 Windows</button><button type="button" data-os="mac">🍎 Mac</button></div>' +
        '<span class="small muted os-tag"></span></div><div class="tlist"></div></div>');
      var list = el.querySelector('.tlist');
      function norm(v) { return v.trim().replace(/\s+/g, ' '); }
      function has(arr, v, ci) { v = ci ? v.toLowerCase() : v; return (arr || []).some(function (a) { return (ci ? a.toLowerCase() : a) === v; }); }
      function render() {
        el.querySelectorAll('[data-os]').forEach(function (b) { b.classList.toggle('on', b.getAttribute('data-os') === os); });
        el.querySelector('.os-tag').textContent = os === 'win' ? '지금은 윈도우 PowerShell 기준' : '지금은 맥 터미널 기준';
        list.innerHTML = card.items.map(function (c, i) {
          return '<div class="challenge' + (solved[i] ? ' ok' : '') + '" data-i="' + i + '"><div class="body">' + md(c.q) + '</div>' +
            '<div class="crow"><span class="tprompt ' + os + '">' + (os === 'win' ? 'PS&gt;' : '%') + '</span><input type="text" placeholder="명령어 입력" autocomplete="off" autocapitalize="off" spellcheck="false" aria-label="명령어 입력"' + (solved[i] ? ' disabled value="' + CC.esc(solved[i]) + '"' : '') + '>' +
            '<button type="button" class="btn sm primary ok-btn"' + (solved[i] ? ' disabled' : '') + '>확인</button></div><div class="cmsg">' + (solved[i] ? '✅ ' + CC.mdInline(c.praise || '정답!') : '') + '</div></div>';
        }).join('');
        list.querySelectorAll('.challenge').forEach(function (box) {
          var i = +box.getAttribute('data-i'), c = card.items[i], inp = box.querySelector('input'), m = box.querySelector('.cmsg');
          function submit() {
            var v = norm(inp.value); if (!v) return;
            var win = os === 'win', other = win ? 'mac' : 'win';
            if (has(c[os], v, win)) {
              solved[i] = v; box.classList.add('ok'); inp.disabled = true; box.querySelector('.ok-btn').disabled = true;
              m.innerHTML = '✅ ' + CC.mdInline(c.praise || '정답!'); CC.confetti(box);
              if (Object.keys(solved).length === card.items.length) ctx.done();
            } else if (!win && has(c.mac, v, true)) m.innerHTML = '🔠 거의 다 왔어! 맥 명령어는 <strong>소문자</strong>로 쳐.';
            else if (has(c[other], v, true)) m.innerHTML = '🔄 그건 <strong>' + (win ? '맥' : '윈도우') + '</strong> 명령이야! 지금은 ' + (win ? '윈도우' : '맥') + ' 기준. (위에서 OS를 바꿔도 돼)';
            else { m.innerHTML = '🤔 ' + CC.mdInline(c.hint || '한 번 더! 명령어 줄 펼치기 카드를 떠올려 봐.'); inp.select(); }
          }
          box.querySelector('.ok-btn').addEventListener('click', submit);
          inp.addEventListener('keydown', function (e) { if (e.key === 'Enter') submit(); });
        });
      }
      el.querySelectorAll('[data-os]').forEach(function (b) {
        b.addEventListener('click', function () { os = b.getAttribute('data-os'); CC.store.set('termOs', os); render(); });
      });
      render();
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
