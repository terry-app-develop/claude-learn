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

  /* ---------------- 학습 길: 추천 순서대로 한 줄 ---------------- */
  function learnPath() {
    var P = window.LEARN_PATH || [], st = store.get();
    var stops = P.map(function (s) { var f = findModule(s.id); return f ? { s: s, m: f.mod } : null; }).filter(Boolean);
    var hereIdx = -1;
    stops.forEach(function (x, i) { if (hereIdx < 0 && x.m.status === 'ready' && !store.isLessonDone(x.m.id)) hereIdx = i; });
    var doneN = stops.filter(function (x) { return store.isLessonDone(x.m.id); }).length;
    var readyN = stops.filter(function (x) { return x.m.status === 'ready'; }).length;
    var fresh = !Object.keys(st.lessons).length && !Object.keys(st.cards).length;

    return '<section class="lpath-wrap">' +
      '<div class="map-title"><h2>🚶 나의 학습 길</h2><span class="small muted">위에서 아래로, 한 정거장씩. 지금 열린 곳 ' + doneN + ' / ' + readyN + ' 완료</span></div>' +
      (fresh ? '<div class="lpath-hello"><span class="wave">👋</span><div><strong>처음이지? 1번 정거장부터 시작하면 돼.</strong><div class="small muted">정거장마다 일상 물건으로 비유한 애니메이션 → 직접 해보기 → 퀴즈 순서야. 10분이면 하나 끝나.</div></div></div>' : '') +
      '<ol class="lpath">' + stops.map(function (x, i) {
        var done = store.isLessonDone(x.m.id), locked = x.m.status !== 'ready', here = i === hereIdx;
        var cls = 'lstop' + (done ? ' done' : '') + (locked ? ' locked' : '') + (here ? ' here' : '');
        var lastIdx = st.last && st.last.lesson === x.m.id && window.LESSONS[x.m.id] ? st.last.idx : 0;
        var href = locked ? '' : '#/lesson/' + x.m.id + (here && lastIdx ? '/' + lastIdx : '');
        var state = done ? '<span class="chip good">✓ 완료 · 복습하기</span>'
          : locked ? '<span class="chip">🚧 만드는 중</span>'
            : here ? '<span class="chip accent">▶ ' + (lastIdx ? '이어서 하기 (' + (lastIdx + 1) + '/' + window.LESSONS[x.m.id].cards.length + ')' : '여기부터 시작') + ' · ' + x.m.mins + '분</span>'
              : '<span class="chip">' + x.m.mins + '분</span>';
        var inner = '<span class="lnum">' + (done ? '✓' : i + 1) + '</span>' +
          '<span class="licon" style="animation-delay:' + (i * -0.4) + 's">' + x.s.icon + '</span>' +
          '<span class="ltext"><span class="lname">' + CC.esc(x.m.title) + '</span>' +
          '<span class="lmeta">' + CC.esc(x.s.metaphor) + '</span>' +
          '<span class="lcan">🎯 ' + CC.esc(x.s.can) + '</span>' + state + '</span>' +
          (here ? '<span class="lflag">👈 오늘 여기!</span>' : '');
        return '<li class="' + cls + '">' + (href ? '<a href="' + href + '">' + inner + '</a>' : '<div>' + inner + '</div>') + '</li>';
      }).join('') + '</ol></section>';
  }

  /* ---------------- 지도(홈) ---------------- */
  CC.pages.home = function (app, params) {
    var st = store.get(), pr = CC.progressPct();
    var sel = params[0] || 'p1';
    var last = st.last && window.LESSONS[st.last.lesson] && !store.isLessonDone(st.last.lesson) ? st.last : null;
    var ordered = (window.LEARN_PATH || []).map(function (s) { var f = findModule(s.id); return f && f.mod; }).filter(Boolean).concat(allModules());
    var firstReady = ordered.filter(function (m) { return m.status === 'ready' && !store.isLessonDone(m.id); })[0];
    var cta = last
      ? '<a class="btn primary pulse" href="#/lesson/' + last.lesson + '/' + last.idx + '">▶ 이어서 하기 · ' + CC.esc(window.LESSONS[last.lesson].title) + ' (' + (last.idx + 1) + '/' + window.LESSONS[last.lesson].cards.length + ')</a>'
      : firstReady ? '<a class="btn primary pulse" href="#/lesson/' + firstReady.id + '">▶ ' + CC.esc(firstReady.title) + ' 시작</a>'
        : '<span class="chip good">열린 레슨을 모두 끝냈어! 🎉</span>';

    app.innerHTML =
      '<section class="hero"><div>' +
      '<h1>안녕! 오늘도 한 칸만 가보자 👋</h1>' +
      '<p>터미널이 처음이어도 괜찮아. 읽기보다 <strong>눌러보고 쳐보면서</strong> 배우는 Claude Code 교실이야.</p>' +
      '<div class="hero-stats"><span class="chip accent">모듈 ' + pr.done + ' / ' + pr.total + '</span><span class="chip warn">⭐ ' + st.xp + ' XP</span><span class="chip good">배지 ' + st.badges.length + '개</span></div>' +
      '</div><div class="hero-cta">' + cta + '<a class="btn" href="#/research">🔬 조사 결과 보기</a></div></section>' +

      learnPath() +

      '<a class="callout proj-cta" href="#/project" style="margin-top:16px;display:block;text-decoration:none;color:inherit">💬 <strong>모든 레슨은 채팅앱 "버디챗" 하나를 만드는 과정으로 설명해.</strong> 레슨 속 "버디챗에선?" 카드가 그 조각이야. <span class="small">→ 전체 그림 보기</span></a>' +

      '<div class="map-title"><h2>🗺️ 전체 지도</h2><span class="small muted">파트별로 모아 본 목차야. 순서는 위의 길을 따라가면 돼</span></div>' +
      '<div class="worldmap">' + window.CURRICULUM.map(function (p) {
        var done = p.modules.filter(function (m) { return store.isLessonDone(m.id); }).length;
        var pct = Math.round(done / p.modules.length * 100);
        return '<button type="button" class="island' + (p.id === sel ? ' selected' : '') + '" data-p="' + p.id + '">' +
          '<span class="orb" style="--p:' + pct + '"><span>' + p.emoji + '</span></span>' +
          '<span class="itext"><span class="pnum">PART ' + p.num + '</span><span class="pname">' + CC.esc(p.title) + '</span>' +
          '<span class="pmeta">' + done + ' / ' + p.modules.length + ' 모듈</span></span></button>';
      }).join('') + '</div>' +
      '<div class="part-host"></div>' +

      '<div class="map-title"><h2>🏅 배지</h2><span class="small muted">모듈을 끝낼 때만 받아 (일부러 적게!)</span></div>' +
      '<div class="badge-shelf">' + (st.badges.length ? st.badges.map(function (b) { return '<span class="badge"><span class="be">' + b.emoji + '</span>' + CC.esc(b.name) + '</span>'; }).join('')
        : '<span class="badge empty">🥚 아직 없어. 첫 레슨의 보스 퀴즈를 깨면 생겨!</span>') + '</div>' +
      '<div style="margin-top:40px;text-align:center"><button type="button" class="btn sm ghost reset-all">진도 초기화</button></div>';

    function renderPart(pid) {
      var p = window.CURRICULUM.filter(function (x) { return x.id === pid; })[0];
      var host = app.querySelector('.part-host');
      var teasers = p.modules.filter(function (m) { return m.teaser && m.status === 'locked'; });
      host.innerHTML = '<div class="part-panel"><header><span class="big">' + p.emoji + '</span><div><h3>PART ' + p.num + ' · ' + CC.esc(p.title) + '</h3><p>' + CC.esc(p.tagline) + '</p></div></header>' +
        '<div class="module-list">' + p.modules.map(function (m) {
          var done = store.isLessonDone(m.id), locked = m.status !== 'ready';
          return '<button type="button" class="module' + (locked ? ' locked' : '') + (done ? ' done' : '') + '" data-m="' + m.id + '">' +
            '<span class="mtop"><span class="mtitle">' + CC.esc(m.title) + '</span>' +
            (done ? '<span class="chip good">✓ 완료</span>' : locked ? '<span class="chip">🔒 곧 열림</span>' : '<span class="chip accent">▶ ' + m.mins + '분</span>') + '</span>' +
            '<span class="mlearn">' + CC.esc(m.learn) + '</span></button>';
        }).join('') + '</div>' +
        (teasers.length ? '<div class="module-teaser">🎁 <strong>곧 열려요:</strong> ' + teasers.map(function (m) { return CC.esc(m.title) + ' — ' + CC.esc(m.teaser); }).join(' · ') + '</div>' : '') +
        '</div>';
      host.querySelectorAll('.module').forEach(function (b) {
        b.addEventListener('click', function () {
          var id = b.getAttribute('data-m'), f = findModule(id);
          if (f.mod.status === 'ready' && window.LESSONS[id]) location.hash = '#/lesson/' + id;
          else CC.toast('🔒 "' + f.mod.title + '"은(는) 아직 만드는 중이야!');
        });
      });
    }
    app.querySelectorAll('.island').forEach(function (b) {
      b.addEventListener('click', function () {
        app.querySelectorAll('.island').forEach(function (x) { x.classList.toggle('selected', x === b); });
        renderPart(b.getAttribute('data-p'));
        history.replaceState(null, '', '#/map/' + b.getAttribute('data-p'));
      });
    });
    renderPart(sel);
    app.querySelector('.reset-all').addEventListener('click', function () {
      if (confirm('진도·XP·배지를 전부 지울까? (되돌릴 수 없어)')) { store.reset(); CC.render(); CC.toast('진도를 초기화했어'); }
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
      '<div class="lesson-top"><a class="btn sm ghost close" href="#/" aria-label="지도로">✕</a>' +
      '<div><div class="ltitle">' + CC.esc(L.title) + '</div><div class="lsub">' + CC.esc(L.subtitle) + ' · 카드 ' + (idx + 1) + ' / ' + n + '</div></div>' +
      '<div class="steps">' + L.cards.map(function (c, i) {
        var cls = 'step-dot' + (store.isCardDone(L.id, i) ? ' done' : '') + (i === idx ? ' current' : '') + (c.type === 'quiz' || c.type === 'boss' ? ' quiz' : '');
        return '<button type="button" class="' + cls + '" data-i="' + i + '" ' + (i > firstUndone && i !== idx ? 'disabled' : '') + ' aria-label="카드 ' + (i + 1) + '"></button>';
      }).join('') + '</div></div>' +
      '<div class="card"><div class="card-content"></div><div class="action-hint"></div></div>' +
      '<div class="lesson-nav"><button type="button" class="btn ghost prev">← 이전</button><button type="button" class="btn primary next">' + (idx === n - 1 ? '완료하기 🎉' : '다음 →') + '</button></div>';

    var hintEl = app.querySelector('.action-hint'), nextBtn = app.querySelector('.next');
    function refresh() {
      var done = store.isCardDone(L.id, idx);
      nextBtn.disabled = !done;
      nextBtn.classList.toggle('pulse', done);
      hintEl.className = 'action-hint' + (done ? ' ok' : '');
      hintEl.textContent = done ? '✅ 완료! 다음으로 가자' : (card.type === 'quiz' || card.type === 'boss' ? '🎯 정답을 맞히면 다음으로 넘어갈 수 있어' : '👆 위에서 직접 해봐야 다음 버튼이 열려');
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
      app.innerHTML = '<div class="card finish"><div class="trophy">🧩</div><h2>거의 다 왔어!</h2><p class="muted">아직 안 끝낸 카드가 ' + missing.length + '장 있어.</p>' +
        '<div class="stats">' + missing.map(function (i) { return '<a class="btn sm" href="#/lesson/' + L.id + '/' + i + '">카드 ' + (i + 1) + ' 하러 가기</a>'; }).join('') + '</div></div>';
      return;
    }
    var first = store.completeLesson(L.id);
    var gotBadge = L.badge && store.addBadge(L.badge);
    var P = (window.LEARN_PATH || []).map(function (x) { return x.id; }), at = P.indexOf(L.id), nextId = null;
    for (var j = at + 1; at >= 0 && j < P.length; j++) { var fm = findModule(P[j]); if (fm && fm.mod.status === 'ready' && !store.isLessonDone(P[j])) { nextId = P[j]; break; } }
    var next = findModule(nextId || L.next || '');
    app.innerHTML = '<div class="card finish"><div class="trophy">' + (L.badge ? L.badge.emoji : '🏆') + '</div>' +
      '<h2>"' + CC.esc(L.title) + '" 완료!</h2>' +
      '<p class="muted">' + (gotBadge ? '새 배지 <strong>' + CC.esc(L.badge.name) + '</strong> 획득! 🎉' : '다시 와줘서 고마워. 복습은 최고의 공부야.') + '</p>' +
      '<div class="stats"><div class="stat"><b>' + n + '</b>카드</div><div class="stat"><b>⭐ ' + store.get().xp + '</b>누적 XP</div><div class="stat"><b>' + CC.progressPct().pct + '%</b>전체 진도</div></div>' +
      (next ? '<div class="next-teaser"><div class="small muted">다음 모듈 미리보기</div><strong>' + (next.mod.status === 'ready' ? '▶ ' : '🔒 ') + CC.esc(next.mod.title) + '</strong>' +
        '<div class="small">' + CC.esc(next.mod.learn) + '</div>' + (next.mod.teaser ? '<div class="chip warn" style="margin-top:6px">🎁 ' + CC.esc(next.mod.teaser) + '</div>' : '') + '</div>' : '') +
      '<div class="stats">' + (next && next.mod.status === 'ready' && window.LESSONS[next.mod.id] ? '<a class="btn primary pulse" href="#/lesson/' + next.mod.id + '">▶ 다음 정거장 시작</a><a class="btn" href="#/">🚶 학습 길로</a>' : '<a class="btn primary" href="#/">🚶 학습 길로</a>') + '<a class="btn" href="#/research">🔬 조사 결과 보기</a><a class="btn ghost" href="#/lesson/' + L.id + '/0">처음부터 복습</a></div></div>';
    if (first || gotBadge) setTimeout(function () { CC.confetti(app.querySelector('.trophy')); }, 250);
  }

  /* ---------------- 조사 결과 ---------------- */
  CC.pages.research = function (app, params) {
    var R = window.RESEARCH, tab = params[0] || 'patterns';
    var TABS = [['patterns', '🎮 재밌게 만든 패턴 5개'], ['ai', '🏢 AI 회사 분해'], ['docs', '📚 공식 문서 대조'], ['quiz', '⚡ 체험 퀴즈']];
    app.innerHTML = '<div class="page-head"><h1>🔬 조사 결과</h1><p class="muted">영상과 공식 문서를 뒤져서 찾은 것들. 카드를 눌러서 뒤집어 봐.</p>' +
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
          '<div><a class="btn sm primary" href="' + p.link + '">' + CC.esc(p.linkLabel) + ' →</a></div>', 'pattern');
        body.querySelector('.pattern-grid').appendChild(f);
      });
    }
    else if (tab === 'ai') {
      body.innerHTML =
        '<div class="callout">' + md('릴스 속 "AI 회사"는 마법이 아니야. 뜯어보면 거의 이 **4가지 조합**이야:') +
        '<div class="vtags" style="display:flex;gap:6px;flex-wrap:wrap;margin-top:6px">' +
        ['🖥️ 터미널 창 여러 개(tmux)', '🧑‍💼 리더 세션 + Agent teams', '🌳 worktree(사본 폴더)', '🤝 서브에이전트(.claude/agents)'].map(function (t) { return '<span class="chip accent">' + t + '</span>'; }).join('') + '</div></div>' +
        '<div class="section"><h2>🎯 미니게임: 과장일까, 쓸모일까?</h2><p class="muted">영상에서 나온 말들이야. 알맞은 상자로 끌어다 놓아 봐.</p><div class="sg"></div></div>' +
        '<div class="section"><h2>📺 영상별 분해</h2><div class="video-list">' + R.videos.map(function (v) {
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
    app.innerHTML = '<div class="page-head"><h1>📖 용어 사전</h1><p class="muted">레슨에서 점선 밑줄 단어가 전부 여기 있어. 총 ' + keys.length + '개.</p></div>' +
      '<input class="search" type="search" placeholder="🔍 찾을 단어 (예: 경로, 세션)" aria-label="용어 검색">' +
      '<div class="gloss-grid"></div>';
    var grid = app.querySelector('.gloss-grid');
    function draw(q) {
      q = (q || '').trim().toLowerCase();
      var hits = keys.filter(function (k) { var g = G[k]; return !q || (g.term + g.def + g.analogy + g.example + k).toLowerCase().indexOf(q) >= 0; });
      grid.innerHTML = hits.length ? hits.map(function (k) {
        var g = G[k];
        return '<div class="gloss' + (k === target ? ' target' : '') + '" id="g-' + k + '"><h3>' + CC.esc(g.term) + '</h3>' +
          '<div class="row"><b>①</b><span>' + CC.esc(g.def) + '</span></div>' +
          '<div class="row"><b>②</b><span>💡 ' + CC.esc(g.analogy) + '</span></div>' +
          '<div class="row"><b>③</b><span>예) ' + CC.esc(g.example) + '</span></div></div>';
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
    app.innerHTML = '<div class="page-head"><h1>ⓘ 출처</h1><p class="muted">이 앱은 아래 자료를 참고해서 만들었어.</p></div><div class="credits">' +
      '<section><h2>📘 교재: claude-howto</h2>' +
      '<p><a href="https://github.com/luongnv89/claude-howto" target="_blank" rel="noopener">github.com/luongnv89/claude-howto</a> — 모듈 순서와 구성, 퀴즈 문제은행을 참고했고, 초보 눈높이로 새로 썼어. 레포 내용과 공식 문서가 다르면 <strong>공식 문서</strong>를 따랐어.</p>' +
      '<p class="small muted">아래는 claude-howto의 MIT 라이선스 원문이야 (라이선스 조건: 저작권 표시와 이 허가문을 함께 남길 것).</p>' +
      '<pre>MIT License\n\nCopyright (c) 2024 luongnv89\n\nPermission is hereby granted, free of charge, to any person obtaining a copy\nof this software and associated documentation files (the "Software"), to deal\nin the Software without restriction, including without limitation the rights\nto use, copy, modify, merge, publish, distribute, sublicense, and/or sell\ncopies of the Software, and to permit persons to whom the Software is\nfurnished to do so, subject to the following conditions:\n\nThe above copyright notice and this permission notice shall be included in all\ncopies or substantial portions of the Software.\n\nTHE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR\nIMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,\nFITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE\nAUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER\nLIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,\nOUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE\nSOFTWARE.</pre></section>' +
      '<section><h2>📚 Claude Code 공식 문서 (2026-12-17 확인)</h2><ul>' +
      [['desktop', '데스크톱 앱 (권한 모드, 사이드바, 세션, worktree)'], ['setup', '설치 (윈도우 PowerShell/CMD, Git for Windows)'], ['checkpointing', '체크포인트와 /rewind'], ['agents', '여러 에이전트 병렬 실행 비교']].map(function (d) {
        return '<li><a href="https://code.claude.com/docs/en/' + d[0] + '" target="_blank" rel="noopener">code.claude.com/docs/en/' + d[0] + '</a> — ' + d[1] + '</li>';
      }).join('') + '</ul></section>' +
      '<section><h2>📺 조사한 영상</h2><p class="small muted">영상 파일은 받지 않고 제목·설명·자막만 분석한 뒤 삭제했어.</p>' +
      '<h3>학습 앱 패턴</h3><ul>' + R.patternSources.map(yt).join('') + '</ul>' +
      '<h3>"AI 회사" · 멀티 에이전트</h3><ul>' + R.videos.map(function (v) { return yt({ id: v.id, title: v.title, channel: v.channel, note: v.subs ? '자막' : '설명란만 · 확인 필요' }); }).join('') + '</ul></section>' +
      '<section><h2>🙋 아직 "확인 필요"인 것</h2><ul>' +
      '<li>데스크톱 앱에서 권한 모드 메뉴를 여는 <strong>윈도우</strong> 단축키 (맥은 Cmd+Shift+M)</li>' +
      '<li>사이드바의 "Group and sort" 메뉴 안의 정확한 옵션 이름 → 스크린샷으로 확인 예정</li>' +
      '<li>"Anthropic이 서브에이전트를 스킬로 합치라고 권한다"는 영상 주장 → 공식 원문 대조 예정</li></ul></section>' +
      '</div>';
  };
})();
