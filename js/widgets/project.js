/* =========================================================
   예시 프로젝트 "버디챗" 화면 조각들
   - CC.projectTree(paths, opts): 경로 목록 → 폴더 그림
   - 카드 type:'project': 단계별로 "버디챗에선 이렇게" 보여주기 (단계마다 파일이 생김)
   - 페이지 #/project: 완성된 폴더 구조(파일 눌러서 설명) + 개발 일지
   ========================================================= */
(function () {
  var CC = window.CC;
  var md = function (s) { return CC.md(s); };

  function fileInfo(p) { return (window.PROJECT.files || []).filter(function (f) { return f.p === p; })[0] || null; }
  function findModule(id) { var r = null; window.CURRICULUM.forEach(function (pt) { pt.modules.forEach(function (m) { if (m.id === id) r = m; }); }); return r; }

  /* 경로 목록 → 중첩 트리 HTML.  opts: { focus:[경로], fresh:{경로:true}, clickable:true, selected:경로 } */
  CC.projectTree = function (paths, opts) {
    opts = opts || {};
    var root = { kids: {} };
    paths.forEach(function (full) {
      var isDir = /\/$/.test(full), segs = full.split('/').filter(Boolean), n = root, acc = '';
      segs.forEach(function (s, i) {
        var last = i === segs.length - 1;
        acc += s + (last && !isDir ? '' : '/');
        if (!n.kids[s]) n.kids[s] = { name: s, path: acc, dir: !last || isDir, kids: {} };
        n = n.kids[s];
      });
    });
    var focus = opts.focus || [], fresh = opts.fresh || {};
    function walk(n) {
      var ks = Object.keys(n.kids).sort(function (a, b) {
        var A = n.kids[a], B = n.kids[b];
        if (A.dir !== B.dir) return A.dir ? -1 : 1;
        return a.toLowerCase().localeCompare(b.toLowerCase());
      });
      if (!ks.length) return '';
      return '<ul>' + ks.map(function (k) {
        var c = n.kids[k], cls = 'pnode' + (focus.indexOf(c.path) >= 0 ? ' focus' : '') + (fresh[c.path] ? ' fresh' : '') + (opts.selected === c.path ? ' sel' : '') + (fileInfo(c.path) ? ' known' : '');
        var tag = opts.clickable ? 'button type="button"' : 'span';
        var icon = c.dir ? '📁' : /\.md$/i.test(c.name) ? '📝' : /\.swift$/i.test(c.name) ? '🦅' : /\.js(on)?$/i.test(c.name) ? '🟨' : /^\.env/.test(c.name) ? '🔐' : '📄';
        return '<li><' + tag + ' class="' + cls + '" data-p="' + CC.esc(c.path) + '">' + icon + ' ' + CC.esc(c.name) + '</' + tag.split(' ')[0] + '>' + walk(c) + '</li>';
      }).join('') + '</ul>';
    }
    return '<div class="ptree-view">' + walk(root) + '</div>';
  };

  function cmdHtml(cmd) {
    if (!cmd) return '';
    var rows = typeof cmd === 'string' ? [['⌨️', cmd]] : [['🪟', cmd.win], ['🍎', cmd.mac]].filter(function (r) { return r[1]; });
    return '<div class="pcmds">' + rows.map(function (r) {
      return '<div class="pcmd"><span class="os">' + r[0] + '</span><code>' + CC.esc(r[1]) + '</code><button type="button" class="copy-btn" data-copy="' + CC.esc(r[1]) + '">복사</button></div>';
    }).join('') + '</div>';
  }
  function codeHtml(code) {
    if (!code) return '';
    return '<div class="pfile"><div class="pfname">📄 ' + CC.esc(code.name) + '</div>' + md('```\n' + code.text + '\n```') + '</div>';
  }

  /* 카드: 버디챗에선?
     { type:'project', title, body, tree:['buddy-chat/'], focus:[…],
       steps:[{ say:'설명', cmd:'명령' | {win, mac}, code:{name, text}, add:['새로 생기는 경로'], focus:['강조할 경로'] }], done:'마무리' } */
  CC.cards.project = function (card, ctx) {
    var P = window.PROJECT, paths = (card.tree || []).slice(), shown = 0, fresh = {};
    var el = CC.el('<div>' +
      '<div class="kicker">' + CC.esc(card.kicker || (P.emoji + ' 예시 프로젝트 · ' + P.name)) + '</div>' +
      '<h2>' + CC.mdInline(card.title) + '</h2>' + (card.body ? '<div class="body">' + md(card.body) + '</div>' : '') +
      '<div class="proj"><div class="proj-tree"><div class="thead">📂 ' + CC.esc(P.folder) + ' (지금 상태)</div><div class="ptw"></div></div>' +
      '<div class="proj-steps"><div class="plog"></div><button type="button" class="btn primary pnext"></button></div></div>' +
      '<div class="pdone"></div></div>');
    var tw = el.querySelector('.ptw'), log = el.querySelector('.plog'), btn = el.querySelector('.pnext');
    function drawTree(focus) { tw.innerHTML = CC.projectTree(paths, { focus: focus || card.focus || [], fresh: fresh }); }
    function reveal() {
      var s = card.steps[shown]; shown++;
      fresh = {};
      (s.add || []).forEach(function (p) { if (paths.indexOf(p) < 0) { paths.push(p); fresh[p] = true; } });
      drawTree(s.focus || s.add);
      var d = CC.el('<div class="pstep"><span class="pnum">' + shown + '</span><div class="pbody">' + md(s.say) + cmdHtml(s.cmd) + codeHtml(s.code) + '</div></div>');
      log.appendChild(d);
      if (shown < card.steps.length) btn.textContent = '▶ 다음 단계 (' + (shown + 1) + ' / ' + card.steps.length + ')';
      else {
        btn.remove();
        el.querySelector('.pdone').innerHTML = '<div class="feedback good"><div class="ftitle">' + P.emoji + ' 버디챗 진행 완료!</div>' + md(card.done || '다음 레슨에서 이어서 만들자.') +
          '<div class="factions"><a class="btn sm" href="#/project">🗺️ 버디챗 전체 그림 보기</a></div></div>';
        ctx.done();
      }
      if (shown > 1) d.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
    }
    btn.addEventListener('click', reveal);
    drawTree();
    reveal();
    return el;
  };

  /* 페이지: 버디챗 전체 그림 */
  CC.pages.project = function (app, params) {
    var P = window.PROJECT, sel = params[0] ? decodeURIComponent(params[0]) : 'buddy-chat/CLAUDE.md';
    var all = P.files.map(function (f) { return f.p; });
    app.innerHTML =
      '<section class="hero"><div><h1>' + P.emoji + ' 예시 프로젝트: ' + CC.esc(P.name) + '</h1>' +
      '<p>' + CC.esc(P.pitch) + '. 이 앱의 <strong>모든 레슨</strong>은 이 채팅앱 하나를 만드는 과정으로 설명해. 레슨마다 나오는 <strong>"💬 버디챗에선?"</strong> 카드가 여기 그림의 한 조각이야.</p></div></section>' +
      '<div class="callout" style="margin-top:16px">' + md(P.why) + '</div>' +
      '<div class="map-title"><h2>📂 완성되면 이런 구조</h2><span class="small muted">파일을 눌러봐</span></div>' +
      '<div class="proj proj-page"><div class="proj-tree"><div class="ptw"></div></div><div class="pdetail"></div></div>' +
      '<div class="map-title"><h2>📅 개발 일지</h2><span class="small muted">레슨 순서 = 만드는 순서</span></div>' +
      '<ol class="stages">' + P.stages.map(function (s, i) {
        var m = findModule(s.lesson), ready = m && m.status === 'ready' && window.LESSONS[s.lesson], done = ready && CC.store.isLessonDone(s.lesson);
        return '<li class="stage' + (done ? ' done' : '') + (ready ? '' : ' locked') + '"><span class="snum">' + (done ? '✓' : i + 1) + '</span><div><strong>' + CC.esc(s.title) + '</strong>' +
          '<div class="small">' + CC.esc(s.desc) + '</div>' +
          '<div class="small muted">' + (ready ? '<a href="#/lesson/' + s.lesson + '">▶ 레슨: ' + CC.esc(m.title) + '</a>' : '🔒 ' + CC.esc(m ? m.title : s.lesson) + ' (곧 열림)') + '</div></div></li>';
      }).join('') + '</ol>';
    var tw = app.querySelector('.ptw'), det = app.querySelector('.pdetail');
    function show(p) {
      sel = p;
      tw.innerHTML = CC.projectTree(all, { clickable: true, selected: p });
      var f = fileInfo(p), m = f && f.lesson ? findModule(f.lesson) : null, ready = m && m.status === 'ready' && window.LESSONS[f.lesson];
      det.innerHTML = f ? '<div class="pd-name">' + (/\/$/.test(p) ? '📁 ' : '📄 ') + CC.esc(p.replace(/^buddy-chat\//, '') || p) + '</div>' + md(f.note) +
        '<div class="small muted" style="margin-top:10px">' + (m ? (ready ? '📚 배우는 곳: <a href="#/lesson/' + f.lesson + '">' + CC.esc(m.title) + '</a>' : '📚 배우는 곳: 🔒 ' + CC.esc(m.title) + ' (곧 열림)') : '📚 Xcode·SwiftUI 쪽은 나중에 맥에서 Claude와 같이 만들 부분이야.') + '</div>'
        : '<div class="small muted">파일을 눌러봐.</div>';
      tw.querySelectorAll('.pnode').forEach(function (b) {
        b.addEventListener('click', function () {
          show(b.getAttribute('data-p'));
          // 좁은 화면(한 줄 배치)에선 설명이 트리 아래에 있어서 스크롤해 줌
          if (innerWidth <= 900) det.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        });
      });
    }
    show(sel);
  };
})();
