/* =========================================================
   눌러 보는 가짜 VS Code (카드 type 'vscode')
   card.files  = [{ p:'server/index.js', c:'내용' }]   폴더는 한 단계까지
   card.open   = 처음 열려 있는 파일 (없으면 아무것도 안 열림)
   card.chat   = { q:'처음 적혀 있는 질문', a:'Claude의 답' }
   card.tasks  = [{ on:'open:CLAUDE.md', t:'할 일', why:'왜', tip:'막혔을 때' }]
     on 에 쓸 수 있는 것: open:파일 · edit · save · view:explorer|git|ext · diff · term · claude · ask
   진짜와 다른 점: 색칠, 자동완성, 확장 설치는 흉내 내지 않는다
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;

  // 앞뒤로 같은 줄을 빼고 바뀐 줄만 - / + 로
  function diffLines(a, b) {
    a = a.split('\n'); b = b.split('\n');
    var s = 0, e = 0;
    while (s < a.length && s < b.length && a[s] === b[s]) s++;
    while (e < a.length - s && e < b.length - s && a[a.length - 1 - e] === b[b.length - 1 - e]) e++;
    return a.slice(0, s).map(function (l) { return [' ', l]; })
      .concat(a.slice(s, a.length - e).map(function (l) { return ['-', l]; }))
      .concat(b.slice(s, b.length - e).map(function (l) { return ['+', l]; }))
      .concat(a.slice(a.length - e).map(function (l) { return [' ', l]; }));
  }

  CC.cards.vscode = function (card, ctx) {
    var os = CC.store.get().termOs || 'win', mac = os === 'mac', KEY = mac ? 'Cmd' : 'Ctrl';
    var files = card.files.map(function (f) { return { p: f.p, orig: f.c, saved: f.c, now: f.c }; });
    var st = { view: 'explorer', cur: card.open || null, diff: false, term: false, chat: false, menu: '', step: 0, log: [] };
    function get(p) { return files.filter(function (f) { return f.p === p; })[0]; }
    function base(p) { return p.split('/').pop(); }
    function changed() { return files.filter(function (f) { return f.saved !== f.orig; }); }

    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div>' +
      '<div class="vs" tabindex="-1"><div class="vs-menu"><button type="button" data-menu="file">File</button><button type="button" data-menu="view">View</button><span class="vs-title">buddy-chat</span><div class="vs-pop"></div></div>' +
      '<div class="vs-main"><div class="vs-act" role="group" aria-label="왼쪽 아이콘 줄"></div><div class="vs-side"></div>' +
      '<div class="vs-edit"><div class="vs-tabs"></div><div class="vs-body"></div></div><div class="vs-chat"></div></div>' +
      '<div class="vs-term"></div><div class="vs-status"></div></div></div>');
    var q = function (s) { return el.querySelector(s); };

    function fire(ev) {   // 할 일에 맞는 행동이면 다음으로
      var t = card.tasks[st.step];
      if (!t || t.on !== ev) return;
      st.step++; CC.confetti(q('.vs-task')); task();
      if (st.step >= card.tasks.length) ctx.done({ xp: 20 });
      else if (card.tasks[st.step].on === 'diff' && st.diff) fire('diff');
    }
    function task() {
      var t = card.tasks[st.step], n = card.tasks.length;
      q('.vs-task').innerHTML = t
        ? '<div class="vs-count">할 일 ' + (st.step + 1) + ' / ' + n + '</div><div class="vs-goal">' + CC.mdInline(t.t) + '</div><p>' + CC.mdInline(t.why) + '</p><details><summary>어디 있는지 모르겠어</summary><p>' + CC.mdInline((t.tip || '').replace(/\{KEY\}/g, KEY)) + '</p></details>'
        : '<div class="vs-goal">' + n + '개 전부 성공!</div><p>' + CC.mdInline(card.done || '이제 이것저것 눌러 봐.') + '</p>';
      q('.vs-task').classList.toggle('ok', !t);
    }

    var ACT = [['explorer', '📁', 'Explorer (탐색기)'], ['git', '🌿', 'Source Control (소스 제어)'], ['ext', '🧩', 'Extensions (확장)']];
    function act() {
      var n = changed().length;
      q('.vs-act').innerHTML = ACT.map(function (a) {
        return '<button type="button" data-view="' + a[0] + '" class="' + (st.view === a[0] ? 'on' : '') + '" title="' + a[2] + '" aria-label="' + a[2] + '"><span aria-hidden="true">' + a[1] + '</span>' + (a[0] === 'git' && n ? '<i>' + n + '</i>' : '') + '</button>';
      }).join('');
    }
    function side() {
      var h = '', last = '';
      if (st.view === 'explorer') {
        h = '<b>탐색기</b>';
        files.slice().sort(function (a, b) { return (b.p.indexOf('/') > 0) - (a.p.indexOf('/') > 0) || a.p.localeCompare(b.p); }).forEach(function (f) {
          var d = f.p.indexOf('/') > 0 ? f.p.split('/')[0] : '';
          if (d && d !== last) { h += '<div class="vs-dir">📂 ' + esc(d) + '</div>'; last = d; }
          h += '<button type="button" data-open="' + esc(f.p) + '" class="' + (d ? 'in ' : '') + (st.cur === f.p && !st.diff ? 'on' : '') + '">' + esc(base(f.p)) + (f.saved !== f.orig ? '<em>M</em>' : '') + '</button>';
        });
      } else if (st.view === 'git') {
        var c = changed();
        h = '<b>소스 제어</b>' + (c.length ? '<div class="vs-dir">바뀐 파일</div>' + c.map(function (f) { return '<button type="button" data-diff="' + esc(f.p) + '" class="' + (st.diff && st.cur === f.p ? 'on' : '') + '">' + esc(base(f.p)) + '<em>M</em></button>'; }).join('') : '<p>바뀐 파일이 없어. 고치고 <strong>저장</strong>해야 여기 나와.</p>');
      } else {
        h = '<b>확장</b><div class="vs-ext"><strong>Claude Code</strong><small>Anthropic</small><small>설치됨</small></div><p>진짜에선 여기서 검색해서 설치해. <strong>만든 곳 이름</strong>을 꼭 봐.</p>';
      }
      q('.vs-side').innerHTML = h;
    }
    function tabs() {
      var f = st.cur && get(st.cur), dirty = f && f.now !== f.saved;
      q('.vs-tabs').innerHTML = (f ? '<span class="vs-tab">' + esc(base(f.p)) + (st.diff ? ' (바뀐 곳)' : '') + ' <i class="' + (dirty ? 'dot' : '') + '" title="' + (dirty ? '저장 안 됨' : '저장됨') + '">' + (dirty ? '●' : '×') + '</i></span>' : '<span class="vs-tab off">열린 파일 없음</span>') +
        '<button type="button" class="vs-claude" aria-label="Claude 열기" title="Claude 열기">✳</button>';
    }
    function gutter() {
      var ta = q('.vs-body textarea'), g = q('.vs-gut'); if (!ta) return;
      var n = ta.value.split('\n').length, s = ''; for (var i = 1; i <= n; i++) s += i + '\n';
      g.textContent = s; ta.rows = Math.max(9, n + 1);
    }
    function body() {
      var f = st.cur && get(st.cur), b = q('.vs-body');
      if (!f) { b.innerHTML = '<p class="vs-empty">왼쪽 탐색기에서 파일을 눌러 봐.</p>'; return; }
      if (st.diff) {
        b.innerHTML = '<div class="vs-diff">' + diffLines(f.orig, f.saved).map(function (l) { return '<div class="' + (l[0] === '-' ? 'del' : l[0] === '+' ? 'add' : '') + '"><span>' + l[0] + '</span>' + (esc(l[1]) || '&nbsp;') + '</div>'; }).join('') + '</div>';
        return;
      }
      b.innerHTML = '<pre class="vs-gut" aria-hidden="true"></pre><textarea spellcheck="false" autocapitalize="off" wrap="off" aria-label="' + esc(f.p) + ' 내용"></textarea>';
      q('.vs-body textarea').value = f.now; gutter();
    }
    function status() {
      var n = changed().length, d = files.filter(function (f) { return f.now !== f.saved; }).length;
      q('.vs-status').textContent = 'main   ' + (d ? '저장 안 된 파일 ' + d + '개' : n ? '세이브(commit) 전인 파일 ' + n + '개' : '바뀐 것 없음');
    }
    function term() {
      q('.vs-term').innerHTML = st.term ? '<div class="vs-thead">터미널</div><pre>' + esc((mac ? 'me@MacBook buddy-chat % ' : 'PS C:\\Users\\me\\projects\\buddy-chat> ') + 'git status --short\n' + (changed().map(function (f) { return ' M ' + f.p; }).join('\n') || '(바뀐 게 없으면 아무 말도 안 해)')) + '</pre><p>이미 <strong>buddy-chat 폴더</strong>에 서 있어. <code>cd</code> 를 안 해도 돼.</p>' : '';
    }
    function sel() {   // 지금 고른 줄 수
      var ta = q('.vs-body textarea'); if (!ta || ta.selectionStart === ta.selectionEnd) return 0;
      return ta.value.slice(ta.selectionStart, ta.selectionEnd).split('\n').length;
    }
    function chat() {
      var c = q('.vs-chat'); c.classList.toggle('on', st.chat);
      if (!st.chat) { c.innerHTML = ''; return; }
      c.innerHTML = '<div class="vs-thead">Claude Code</div><div class="vs-log">' + (st.log.map(function (m) { return '<p class="' + m[0] + '">' + CC.mdInline(m[1]) + '</p>'; }).join('') || '<p>무엇을 도와드릴까요?</p>') + '</div>' +
        '<small class="vs-ctx"></small><textarea rows="2" aria-label="Claude에게 보낼 말">' + esc(card.chat.q) + '</textarea><button type="button" class="btn sm primary vs-ask">보내기</button>';
      ctxLine();
    }
    function ctxLine() { var x = q('.vs-ctx'), n = sel(); if (x) x.textContent = st.cur ? '보이는 파일: ' + base(st.cur) + (n ? ', 고른 줄 ' + n + '개' : '') : '열린 파일 없음'; }
    function all() { act(); side(); tabs(); body(); status(); term(); ctxLine(); }

    function save() {
      var f = st.cur && get(st.cur); if (!f || st.diff) return;
      var had = f.now !== f.saved; f.saved = f.now; act(); side(); tabs(); status(); term();
      if (had) fire('save');
    }
    function toggleTerm() { st.term = !st.term; term(); if (st.term) fire('term'); }
    function pop(m) {
      st.menu = st.menu === m ? '' : m;
      q('.vs-pop').innerHTML = !st.menu ? '' : m === 'file' ? '<button type="button" data-do="save">Save <span>' + KEY + '+S</span></button>' : '<button type="button" data-do="term">Terminal <span>Ctrl+`</span></button>';
      q('.vs-pop').className = 'vs-pop' + (st.menu ? ' on ' + m : '');
    }

    el.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !b.closest('.vs')) { if (st.menu) pop(st.menu); return; }
      var a = function (n) { return b.getAttribute(n); };
      if (a('data-menu')) return pop(a('data-menu'));
      if (st.menu) pop(st.menu);
      if (a('data-do') === 'save') return save();
      if (a('data-do') === 'term') return toggleTerm();
      if (a('data-view')) { st.view = a('data-view'); act(); side(); return fire('view:' + st.view); }
      if (a('data-open')) { st.cur = a('data-open'); st.diff = false; all(); return fire('open:' + st.cur); }
      if (a('data-diff')) { st.cur = a('data-diff'); st.diff = true; all(); return fire('diff'); }
      if (b.classList.contains('vs-claude')) { st.chat = !st.chat; chat(); if (st.chat) fire('claude'); return; }
      if (b.classList.contains('vs-ask')) {
        var ta = q('.vs-chat textarea'), v = ta.value.trim(); if (!v) return ta.focus();
        st.log.push(['me', v]);
        st.log.push(['cl', st.cur === card.chat.file && !st.diff ? card.chat.a : '지금은 `' + (st.cur ? base(st.cur) : '아무 파일도') + '` ' + (st.cur ? '가 열려 있네요. `' : '안 열려 있네요. `') + base(card.chat.file) + '` 를 열고 물어봐 주세요.']);
        var ok = st.cur === card.chat.file && !st.diff; chat(); if (ok) fire('ask');
      }
    });
    el.addEventListener('input', function (e) {
      if (!e.target.closest('.vs-body')) return;
      var f = get(st.cur); f.now = e.target.value; gutter(); tabs(); status();
      if (f.now !== f.saved) fire('edit');
    });
    ['select', 'keyup', 'mouseup'].forEach(function (n) { el.addEventListener(n, function (e) { if (e.target.closest && e.target.closest('.vs-body')) ctxLine(); }); });
    el.addEventListener('keydown', function (e) {
      if (!e.target.closest('.vs')) return;
      if ((e.ctrlKey || e.metaKey) && (e.key === 's' || e.code === 'KeyS')) { e.preventDefault(); save(); }
      else if (e.ctrlKey && (e.key === '`' || e.code === 'Backquote')) { e.preventDefault(); toggleTerm(); }
    });
    task(); all(); chat();
    return el;
  };
})();
