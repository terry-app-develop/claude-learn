/* =========================================================
   화면(페이지)들: 지도(홈) · 레슨 · 조사 결과 · 용어 사전 · 출처
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var md = function (s) { return CC.md(s); };
  var store = CC.store;

  function allModules() { var a = []; window.CURRICULUM.forEach(function (p) { p.modules.forEach(function (m) { a.push(m); }); }); return a; }
  function findModule(id) { var r = null; window.CURRICULUM.forEach(function (p) { p.modules.forEach(function (m) { if (m.id === id) r = { part: p, mod: m }; }); }); return r; }
  CC.progressPct = function () {
    var mods = allModules(), done = mods.filter(function (m) { return store.isLessonDone(m.id); }).length;
    return { done: done, total: mods.length, pct: Math.round(done / mods.length * 100) };
  };

  CC.pages = {};

  /* ---------------- 학습 길: 추천 순서 (LEARN_PATH) ---------------- */
  function pathStops() {
    return (window.LEARN_PATH || []).map(function (s) { var f = findModule(s.id); return f ? { s: s, m: f.mod } : null; }).filter(Boolean);
  }
  function lastIdxOf(id) {
    var st = store.get();
    return st.last && st.last.lesson === id && window.LESSONS[id] && !store.isLessonDone(id) ? st.last.idx : 0;
  }
  function learnPath(stops, hereIdx) {
    var doneN = stops.filter(function (x) { return store.isLessonDone(x.m.id); }).length;
    var readyN = stops.filter(function (x) { return x.m.status === 'ready'; }).length;
    return '<section class="home-sec">' +
      '<div class="sec-head"><h2>학습 길</h2><p>위에서부터 한 정거장씩. 열린 정거장 ' + readyN + '개 중 ' + doneN + '개 완료</p></div>' +
      '<ol class="line">' + stops.map(function (x, i) {
        var done = store.isLessonDone(x.m.id), locked = x.m.status !== 'ready', here = i === hereIdx;
        var li = lastIdxOf(x.m.id);
        var href = locked ? '' : '#/lesson/' + x.m.id + (here && li ? '/' + li : '');
        var side = done ? '완료' : locked ? '준비 중' : here ? (li ? (li + 1) + ' / ' + window.LESSONS[x.m.id].cards.length : x.m.mins + '분') : x.m.mins + '분';
        var inner = '<span class="dot">' + (done ? '✓' : i + 1) + '</span>' +
          '<span class="stxt"><span class="sname">' + CC.esc(x.m.title) + '</span>' +
          '<span class="smeta">' + CC.esc(x.s.metaphor) + '</span>' +
          '</span>' +
          '<span class="sside">' + side + '</span>';
        return '<li class="stop' + (done ? ' done' : '') + (locked ? ' locked' : '') + (here ? ' here' : '') + '">' +
          (href ? '<a href="' + href + '">' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
      }).join('') + '</ol></section>';
  }

  /* ---------------- 홈 ---------------- */
  CC.pages.home = function (app, params) {
    var st = store.get();
    var sel = params[0] || 'p1';
    var stops = pathStops(), hereIdx = -1;
    stops.forEach(function (x, i) { if (hereIdx < 0 && x.m.status === 'ready' && !store.isLessonDone(x.m.id)) hereIdx = i; });
    var here = hereIdx >= 0 ? stops[hereIdx] : null;
    var lessonsDone = Object.keys(st.lessons).length;

    // 오늘 할 것: 학습 길에서 아직 안 끝난 첫 정거장
    var today;
    if (here) {
      var li = lastIdxOf(here.m.id), L = window.LESSONS[here.m.id];
      today = '<section class="today">' +
        '<div class="today-icon" aria-hidden="true">' + here.s.icon + '</div>' +
        '<div><div class="today-label">' + (li ? '이어서 할 레슨' : lessonsDone ? '다음 레슨' : '처음이라면 여기서 시작') + '</div>' +
        '<h1 class="today-title">' + CC.esc(here.m.title) + '</h1>' +
        '<p class="today-desc">끝나면 ' + CC.esc(here.s.can) + '. ' + (li ? '카드 ' + (li + 1) + '번째부터 이어서 하면 돼.' : '약 ' + here.m.mins + '분 걸려.') + '</p>' +
        '<div class="today-actions"><a class="btn primary lg" href="#/lesson/' + here.m.id + (li ? '/' + li : '') + '">' + (li ? '이어서 하기' : '시작하기') + '</a>' +
        '<span class="today-stats"><span><b>' + lessonsDone + '</b> 레슨 완료</span><span><b>' + st.xp + '</b> XP</span><span><b>' + st.badges.length + '</b> 배지</span></span></div>' +
        '</div></section>';
    } else {
      var more = stops.some(function (x) { return x.m.status !== 'ready'; });
      today = '<section class="today"><div class="today-icon" aria-hidden="true">' + (more ? '🏁' : '🎓') + '</div><div>' +
        '<div class="today-label">' + (more ? '지금 열린 레슨' : '학습 길 완주') + '</div><h1 class="today-title">모두 끝냈어</h1>' +
        '<p class="today-desc">' + (more ? '다음 레슨은 만드는 중이야. 그동안 끝낸 레슨을 복습해도 좋아.' : '이제 네 앱을 만들 차례야. 화면 하나짜리 작은 앱부터 시작해 봐.') + '</p>' +
        '<div class="today-actions">' + (more ? '' : '<a class="btn primary lg" href="#/lesson/p5-templates/2">첫 부탁 복사하러 가기</a>') + '<span class="today-stats"><span><b>' + lessonsDone + '</b> 레슨 완료</span><span><b>' + st.xp + '</b> XP</span><span><b>' + st.badges.length + '</b> 배지</span></span></div></div></section>';
    }

    app.innerHTML = today + learnPath(stops, hereIdx) +

      '<section class="home-sec"><div class="glist">' +
      '<a class="grow" href="#/project"><span class="gt"><span class="gname">예시 프로젝트, 버디챗</span>' +
      '<span class="gsub">모든 레슨은 채팅앱 하나를 만드는 과정으로 설명해. 완성된 모습을 먼저 봐 둬.</span></span><span class="gside"></span></a>' +
      '<a class="grow" href="#/glossary"><span class="gt"><span class="gname">용어 사전</span>' +
      '<span class="gsub">레슨에서 점선 밑줄이 있는 단어를 한곳에 모았어.</span></span><span class="gside"></span></a>' +
      '</div></section>' +

      '<section class="home-sec"><div class="sec-head"><h2>전체 목차</h2><p>파트별로 모아 본 목록. 순서는 위의 학습 길을 따라가면 돼</p></div>' +
      '<div class="parts" role="tablist">' + window.CURRICULUM.map(function (p) {
        return '<button type="button" role="tab" data-p="' + p.id + '" class="' + (p.id === sel ? 'on' : '') + '">' + CC.esc(p.short || p.title) + '</button>';
      }).join('') + '</div><div class="part-host"></div></section>' +

      '<section class="home-sec"><div class="sec-head"><h2>배지</h2><p>레슨의 마지막 퀴즈를 통과하면 하나씩 받아</p></div>' +
      '<div class="badge-shelf">' + (st.badges.length ? st.badges.map(function (b) { return '<span class="badge"><span class="be">' + b.emoji + '</span>' + CC.esc(b.name) + '</span>'; }).join('')
        : '<span class="badge empty">아직 없어. 첫 레슨의 마지막 퀴즈를 통과하면 생겨.</span>') + '</div></section>' +
      '<div class="home-foot"><button type="button" class="btn sm ghost reset-all">진도 초기화</button></div>';

    function renderPart(pid) {
      var p = window.CURRICULUM.filter(function (x) { return x.id === pid; })[0];
      app.querySelector('.part-host').innerHTML = '<p class="part-tag">' + CC.esc(p.tagline) + '</p><div class="glist">' + p.modules.map(function (m) {
        var done = store.isLessonDone(m.id), locked = m.status !== 'ready';
        return '<button type="button" class="grow' + (locked ? ' locked' : '') + (done ? ' done' : '') + '" data-m="' + m.id + '">' +
          '<span class="gt"><span class="gname">' + CC.esc(m.title) + '</span><span class="gsub">' + CC.esc(m.learn) + '</span></span>' +
          '<span class="gside">' + (done ? '완료' : locked ? '준비 중' : m.mins + '분') + '</span></button>';
      }).join('') + '</div>';
      app.querySelectorAll('.part-host .grow').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-m'), f = findModule(id);
          if (f.mod.status === 'ready' && window.LESSONS[id]) location.hash = '#/lesson/' + id;
          else CC.toast('"' + f.mod.title + '" 레슨은 아직 만드는 중이야');
        });
      });
    }
    app.querySelectorAll('.parts button').forEach(function (b) {
      b.addEventListener('click', function () {
        app.querySelectorAll('.parts button').forEach(function (x) { x.classList.toggle('on', x === b); });
        renderPart(b.getAttribute('data-p'));
        history.replaceState(null, '', '#/map/' + b.getAttribute('data-p'));
      });
    });
    renderPart(sel);
    app.querySelector('.reset-all').addEventListener('click', function () {
      if (confirm('진도, XP, 배지를 전부 지울까? 되돌릴 수 없어.')) { store.reset(); CC.render(); CC.toast('진도를 초기화했어'); }
    });
  };

  /* ---------------- 레슨 플레이어 ---------------- */
  CC.pages.lesson = function (app, params) {
    var L = window.LESSONS[params[0]];
    if (!L) { app.innerHTML = '<div class="card"><h2>앗, 그런 레슨은 없어</h2><a class="btn" href="#/">지도로 돌아가기</a></div>'; return; }
    var n = L.cards.length, idx = Math.max(0, Math.min(n, parseInt(params[1] || '0', 10) || 0));
    if (idx >= n) return finish(app, L);
    store.setLast(L.id, idx);

    var card = L.cards[idx];
    var firstUndone = 0; while (firstUndone < n && store.isCardDone(L.id, firstUndone)) firstUndone++;

    app.innerHTML =
      '<div class="lesson-top"><a class="btn close" href="#/" aria-label="홈으로" title="홈으로">✕</a>' +
      '<div><div class="ltitle">' + CC.esc(L.title) + '</div><div class="lsub">' + (idx + 1) + ' / ' + n + '</div></div>' +
      '<div class="steps">' + L.cards.map(function (c, i) {
        var cls = 'step-dot' + (store.isCardDone(L.id, i) ? ' done' : '') + (i === idx ? ' current' : '') + (c.type === 'quiz' || c.type === 'boss' ? ' quiz' : '');
        return '<button type="button" class="' + cls + '" data-i="' + i + '" ' + (i > firstUndone && i !== idx ? 'disabled' : '') + ' aria-label="카드 ' + (i + 1) + '"></button>';
      }).join('') + '</div></div>' +
      '<div class="card"><div class="card-content"></div><div class="action-hint"></div></div>' +
      '<div class="lesson-nav"><button type="button" class="btn ghost prev">이전</button><button type="button" class="btn primary next">' + (idx === n - 1 ? '레슨 완료' : '다음') + '</button></div>';

    var hintEl = app.querySelector('.action-hint'), nextBtn = app.querySelector('.next');
    function refresh() {
      var done = store.isCardDone(L.id, idx);
      nextBtn.disabled = !done;
      nextBtn.classList.toggle('pulse', done);
      hintEl.className = 'action-hint' + (done ? ' ok' : '');
      hintEl.textContent = done ? '완료. 다음으로 넘어가도 돼.' : (card.type === 'quiz' || card.type === 'boss' ? '정답을 맞히면 다음 버튼이 열려.' : '위에서 직접 해 보면 다음 버튼이 열려.');
    }
    var ctx = {
      lesson: L, idx: idx,
      isDone: function () { return store.isCardDone(L.id, idx); },
      done: function (o) {
        o = o || {};
        var xp = o.xp || 10;
        if (store.markCard(L.id, idx, xp)) CC.toast('+' + xp + ' XP', 'good');
        var dot = app.querySelector('.step-dot[data-i="' + idx + '"]'); if (dot) dot.classList.add('done');
        var nd = app.querySelector('.step-dot[data-i="' + (idx + 1) + '"]'); if (nd) nd.disabled = false;
        refresh();
      },
      goto: function (i) { location.hash = '#/lesson/' + L.id + '/' + i; }
    };
    var render = CC.cards[card.type];
    app.querySelector('.card-content').appendChild(render ? render(card, ctx) : CC.el('<p>알 수 없는 카드 종류: ' + CC.esc(card.type) + '</p>'));
    refresh();

    app.querySelector('.prev').disabled = idx === 0;
    app.querySelector('.prev').addEventListener('click', function () { ctx.goto(idx - 1); });
    nextBtn.addEventListener('click', function () { ctx.goto(idx + 1); });
    app.querySelectorAll('.step-dot').forEach(function (d) { d.addEventListener('click', function () { ctx.goto(+d.getAttribute('data-i')); }); });
  };

  function finish(app, L) {
    var n = L.cards.length, missing = [];
    for (var i = 0; i < n; i++) if (!store.isCardDone(L.id, i)) missing.push(i);
    if (missing.length) {
      app.innerHTML = '<div class="card finish"><div class="trophy">🧩</div><h2>거의 다 왔어</h2><p class="muted">아직 안 끝낸 카드가 ' + missing.length + '장 있어. 카드 ' + missing.map(function (i) { return i + 1; }).join(', ') + '.</p>' +
        '<div class="stats"><a class="btn primary" href="#/lesson/' + L.id + '/' + missing[0] + '">카드 ' + (missing[0] + 1) + '부터 이어서 하기</a><a class="btn ghost" href="#/">홈으로</a></div></div>';
      return;
    }
    var first = store.completeLesson(L.id);
    var gotBadge = L.badge && store.addBadge(L.badge);
    var P = (window.LEARN_PATH || []).map(function (x) { return x.id; }), at = P.indexOf(L.id), nextId = null;
    for (var j = 1; at >= 0 && j < P.length; j++) { var pid = P[(at + j) % P.length], fm = findModule(pid); if (fm && fm.mod.status === 'ready' && !store.isLessonDone(pid)) { nextId = pid; break; } }   // 끝까지 갔으면 앞쪽에 남은 레슨으로
    var next = findModule(nextId || L.next || '');
    app.innerHTML = '<div class="card finish"><div class="trophy">' + (L.badge ? L.badge.emoji : '🏆') + '</div>' +
      '<h2>' + CC.esc(L.title) + ' 완료</h2>' +
      '<p class="muted">' + (gotBadge ? '새 배지 <strong>' + CC.esc(L.badge.name) + '</strong>을(를) 받았어.' : '다시 와줘서 고마워. 복습은 최고의 공부야.') + '</p>' +
      '<div class="stats"><div class="stat"><b>' + n + '</b>카드</div><div class="stat"><b>' + store.get().xp + '</b>누적 XP</div><div class="stat"><b>' + CC.progressPct().pct + '%</b>전체 진도</div></div>' +
      (next ? '<div class="next-teaser"><div class="small muted">' + (next.mod.status === 'ready' ? '다음 레슨' : '다음 레슨 (준비 중)') + '</div><strong>' + CC.esc(next.mod.title) + '</strong>' +
        '<div class="small">' + CC.esc(next.mod.learn) + '</div>' + (next.mod.teaser ? '<div class="small muted" style="margin-top:6px">' + CC.esc(next.mod.teaser) + '</div>' : '') + '</div>' : '') +
      '<div class="stats">' + (next && next.mod.status === 'ready' && window.LESSONS[next.mod.id] ? '<a class="btn primary" href="#/lesson/' + next.mod.id + '">다음 레슨 시작</a><a class="btn" href="#/">홈으로</a>' : '<a class="btn primary" href="#/">홈으로</a>') + '<a class="btn ghost" href="#/lesson/' + L.id + '/0">처음부터 복습</a></div></div>';
    if (first || gotBadge) setTimeout(function () { CC.confetti(app.querySelector('.trophy')); }, 250);
  }

  /* ---------------- 조사 결과 ---------------- */
  CC.pages.research = function (app, params) {
    var R = window.RESEARCH, tab = params[0] || 'patterns';
    var TABS = [['patterns', '재밌게 만든 패턴 5개'], ['ai', 'AI 회사 분해'], ['docs', '공식 문서 대조'], ['quiz', '체험 퀴즈']];
    app.innerHTML = '<div class="page-head"><h1>조사 결과</h1><p class="muted">영상과 공식 문서를 뒤져서 찾은 것들. 카드를 눌러서 뒤집어 봐.</p>' +
      '<details class="callout small"><summary><strong>어떻게 조사했어?</strong> (눌러서 펼치기)</summary>' + md(R.method.map(function (m) { return '- ' + m; }).join('\n')) + '</details></div>' +
      '<div class="tabs">' + TABS.map(function (t) { return '<button type="button" data-t="' + t[0] + '" class="' + (t[0] === tab ? 'on' : '') + '">' + t[1] + '</button>'; }).join('') + '</div>' +
      '<div class="tab-body"></div>';
    app.querySelectorAll('.tabs button').forEach(function (b) {
      b.addEventListener('click', function () { location.hash = '#/research/' + b.getAttribute('data-t'); });
    });
    var body = app.querySelector('.tab-body');

    if (tab === 'patterns') {
      body.innerHTML = '<div class="pattern-grid"></div>';
      R.patterns.forEach(function (p) {
        var f = CC.flipEl('<span class="pn">' + p.n + '</span><span style="font-size:36px">' + p.emoji + '</span>' + CC.esc(p.title) + '<span class="tap">👆 눌러서 뒤집기</span>',
          '<span class="lab">📺 영상에서 본 것</span><div>' + CC.mdInline(p.seen) + '</div>' +
          '<span class="lab">🛠️ 이 앱에 적용</span><div>' + CC.mdInline(p.applied) + '</div>' +
          '<div><a class="btn sm primary" href="' + p.link + '">' + CC.esc(p.linkLabel) + '</a></div>', 'pattern');
        body.querySelector('.pattern-grid').appendChild(f);
      });
    }
    else if (tab === 'ai') {
      body.innerHTML =
        '<div class="callout">' + md('릴스 속 "AI 회사"는 마법이 아니야. 뜯어보면 거의 이 **4가지 조합**이야:') +
        '<div class="vtags" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
        ['🖥️ 터미널 창 여러 개(tmux)', '🧑‍💼 리더 세션 + Agent teams', '🌳 worktree(사본 폴더)', '🤝 서브에이전트(.claude/agents)'].map(function (t) { return '<span class="chip accent">' + t + '</span>'; }).join('') + '</div></div>' +
        '<div class="section"><h2>미니게임: 과장일까, 쓸모일까?</h2><p class="muted">영상에서 나온 말들이야. 알맞은 상자로 끌어다 놓아 봐.</p><div class="sg"></div></div>' +
        '<div class="section"><h2>영상별 분해</h2><div class="video-list">' + R.videos.map(function (v) {
          return '<div class="video"><div><div class="vt">' + CC.esc(v.title) + '</div><div class="vc">' + CC.esc(v.channel) + (v.subs ? ' · 자막 분석' : ' · 설명란만') + '</div>' +
            '<div class="vtags">' + v.how.map(function (h) { return '<span class="chip' + (h === '확인 필요' ? ' warn' : '') + '">' + CC.esc(h) + '</span>'; }).join('') + '</div></div>' +
            '<span class="chip ' + (v.subs ? 'good' : 'warn') + '">' + (v.subs ? '확인함' : '확인 필요') + '</span>' +
            '<details><summary>쓸모 vs 과장 보기</summary><p>🛠️ <strong>쓸모:</strong> ' + CC.mdInline(v.useful) + '</p><p>📣 <strong>과장·주의:</strong> ' + CC.mdInline(v.hype) + '</p></details></div>';
        }).join('') + '</div></div>';
      CC.sortGame(body.querySelector('.sg'), { buckets: R.hypeSort.buckets, items: R.hypeSort.items, done: R.hypeSort.done });
    }
    else if (tab === 'docs') {
      body.innerHTML = '<p class="muted">Claude Code는 자주 바뀌어. 인터넷에 돌아다니는 정보 중 <strong>공식 문서와 다른 것</strong>을 모았어. 뒤집으면 지금 공식 문서 내용이 나와.</p><div class="compare-grid"></div>';
      R.compare.forEach(function (c) {
        var f = CC.flipEl('<span class="old">❓ 흔히 알려진 것</span>' + CC.mdInline(c.old) + '<span class="tap">👆 뒤집어서 공식 문서 보기</span>',
          '<div class="chip good" style="align-self:flex-start;margin-bottom:6px">✅ 지금 공식 문서</div><div>' + CC.mdInline(c.now) + '</div><div class="small muted" style="margin-top:6px">출처: ' + CC.esc(c.src) + '</div>', 'compare');
        body.querySelector('.compare-grid').appendChild(f);
      });
    }
    else {
      body.innerHTML = '<div class="card" style="margin:0"><div class="qbox"></div></div>';
      CC.quiz.boss(body.querySelector('.qbox'), { questions: R.quiz, pass: 2 }, {
        onPass: function () { if (store.markCard('research', 0, 20)) CC.toast('+20 XP', 'good'); }
      });
    }
  };

  /* ---------------- 용어 사전 ---------------- */
  CC.pages.glossary = function (app, params) {
    var G = window.GLOSSARY, keys = Object.keys(G).sort(function (a, b) { return G[a].term.localeCompare(G[b].term, 'ko'); });
    var target = params[0] ? decodeURIComponent(params[0]) : null;
    app.innerHTML = '<div class="page-head"><h1>용어 사전</h1><p class="muted">레슨에서 점선 밑줄 단어가 전부 여기 있어. 총 ' + keys.length + '개.</p></div>' +
      '<input class="search" type="search" placeholder="찾을 단어 (예: 경로, 세션)" aria-label="용어 검색">' +
      '<div class="gloss-grid"></div>';
    var grid = app.querySelector('.gloss-grid');
    function draw(q) {
      q = (q || '').trim().toLowerCase();
      var hits = keys.filter(function (k) { var g = G[k]; return !q || (g.term + g.def + g.analogy + g.example + k).toLowerCase().indexOf(q) >= 0; });
      grid.innerHTML = hits.length ? hits.map(function (k) {
        var g = G[k];
        return '<div class="gloss' + (k === target ? ' target' : '') + '" id="g-' + k + '"><h3>' + CC.esc(g.term) + '</h3>' +
          '<div class="row"><b>뜻</b><span>' + CC.esc(g.def) + '</span></div>' +
          '<div class="row"><b>비유</b><span>' + CC.esc(g.analogy) + '</span></div>' +
          '<div class="row"><b>예시</b><span>' + CC.esc(g.example) + '</span></div></div>';
      }).join('') : '<p class="muted">찾는 단어가 없어. 필요한 용어면 알려줘, 추가할게!</p>';
    }
    draw();
    app.querySelector('.search').addEventListener('input', function (e) { draw(e.target.value); });
    if (target) { var t = document.getElementById('g-' + target); if (t) setTimeout(function () { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 50); }
  };

  /* ---------------- 출처 ---------------- */
  CC.pages.credits = function (app) {
    var R = window.RESEARCH;
    function yt(v) { return '<li><a href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.id) + '" target="_blank" rel="noopener">' + CC.esc(v.title) + '</a> — ' + CC.esc(v.channel) + (v.note ? ' <span class="muted small">(' + CC.esc(v.note) + ')</span>' : '') + '</li>'; }
    app.innerHTML = '<div class="page-head"><h1>출처</h1><p class="muted">이 앱은 아래 자료를 참고해서 만들었어.</p></div><div class="credits">' +
      '<section><h2>교재: claude-howto</h2>' +
      '<p><a href="https://github.com/luongnv89/claude-howto" target="_blank" rel="noopener">github.com/luongnv89/claude-howto</a> — 모듈 순서와 구성, 퀴즈 문제은행을 참고했고, 초보 눈높이로 새로 썼어. 레포 내용과 공식 문서가 다르면 <strong>공식 문서</strong>를 따랐어.</p>' +
      '<p class="small muted">아래는 claude-howto의 MIT 라이선스 원문이야 (라이선스 조건: 저작권 표시와 이 허가문을 함께 남길 것).</p>' +
      '<pre>MIT License\n\nCopyright (c) 2024 luongnv89\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.</pre></section>' +
      '<section><h2>Claude Code 공식 문서 (2026-12-17 확인)</h2><ul>' +
      [['desktop', '데스크톱 앱 (권한 모드, 사이드바, 세션, worktree)'], ['setup', '설치 (윈도우 PowerShell/CMD, Git for Windows)'], ['checkpointing', '체크포인트와 /rewind'], ['agents', '여러 에이전트 병렬 실행 비교']].map(function (d) {
        return '<li><a href="https://code.claude.com/docs/en/' + d[0] + '" target="_blank" rel="noopener">code.claude.com/docs/en/' + d[0] + '</a> — ' + d[1] + '</li>';
      }).join('') + '</ul></section>' +
      '<section><h2>조사한 영상</h2><p class="small muted">영상 파일은 받지 않고 제목·설명·자막만 분석한 뒤 삭제했어.</p>' +
      '<h3>학습 앱 패턴</h3><ul>' + R.patternSources.map(yt).join('') + '</ul>' +
      '<h3>"AI 회사" · 멀티 에이전트</h3><ul>' + R.videos.map(function (v) { return yt({ id: v.id, title: v.title, channel: v.channel, note: v.subs ? '자막' : '설명란만 · 확인 필요' }); }).join('') + '</ul></section>' +
      '<section><h2>아직 "확인 필요"인 것</h2><ul>' +
      '<li>데스크톱 앱에서 권한 모드 메뉴를 여는 <strong>윈도우</strong> 단축키 (맥은 Cmd+Shift+M)</li>' +
      '<li>사이드바의 "Group and sort" 메뉴 안의 정확한 옵션 이름 → 스크린샷으로 확인 예정</li></ul></section>' +
      '</div>';
  };
})();
