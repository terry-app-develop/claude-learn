/* =========================================================
   실전 템플릿 상자 (카드 type 'tplkit')
   앱 이름과 첫 기능을 넣으면 세션 구성표, 방마다 첫 부탁, 인수인계 틀이 완성되고 복사된다.
   card.rooms = [{ id, name, job, when, where, server?:true, text }]     server: 서버가 있을 때만 보임
   card.files = [{ id, name, job, text }]
   글 안의 {앱} {기능} {방} 은 쓴 내용으로 바뀐다. {방} = 01 방의 이름
   쓴 내용은 이 브라우저에만 저장(localStorage 'cc101.tpl'). 어디로도 보내지 않는다
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc, KEY = 'cc101.tpl';
  var SECRET = /(sk-[\w-]{6,}|ghp_\w{6,}|AKIA\w{8,}|api[_ ]?key\s*[=:]|비밀번호\s*[=:]|password\s*[=:])/i;

  CC.cards.tplkit = function (card, ctx) {
    var st = { app: '', feat: '', server: false }, sel = card.rooms[0].id, did = {}, finished = false, msg = '';
    try {
      var old = JSON.parse(localStorage.getItem(KEY) || 'null'), mdb = JSON.parse(localStorage.getItem('cc101.mdb') || 'null');
      if (old) Object.keys(st).forEach(function (k) { if (typeof old[k] === typeof st[k]) st[k] = old[k]; });
      else if (mdb && typeof mdb.name === 'string') st.app = mdb.name.slice(0, 24);   // CLAUDE.md 레슨에서 쓴 앱 이름을 이어 쓴다
    } catch (e) { /* 저장이 막혀 있으면 그냥 새로 시작 */ }
    function field(k, l, ph) { return '<label class="mb-f"><span>' + l + '</span><input type="text" data-k="' + k + '" value="' + esc(st[k]).replace(/"/g, '&quot;') + '" placeholder="' + esc(ph) + '" autocomplete="off" spellcheck="false" maxlength="24"></label>'; }
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="tk-form">' + field('app', '앱 이름', '버디챗') + field('feat', '처음 만들 기능', '로그인 화면') +
      '<div class="mb-f"><span>서버도 만들어?</span><div class="cr-seg" role="group"><button type="button" data-sv="0">화면만</button><button type="button" data-sv="1">서버도</button></div></div></div>' +
      '<div class="tk-list"></div></div>');
    var q = function (s) { return el.querySelector(s); };

    function ok() { return st.app.trim() && st.feat.trim() && !SECRET.test(st.app + '\n' + st.feat); }
    function room1() { return '01-' + (st.feat.trim() || '첫 기능').replace(/\s+/g, ''); }
    function fill(t) { return t.split('{앱}').join(st.app.trim() || '앱 이름').split('{기능}').join(st.feat.trim() || '첫 기능').split('{방}').join(room1()); }
    function rooms() { return card.rooms.filter(function (r) { return !r.server || st.server; }); }
    function table() {
      return '# ' + (st.app.trim() || '앱 이름') + ' 세션 구성표\n\n| 방 이름 | 하는 일 | 언제 열까 | 어디서 |\n|---|---|---|---|\n' +
        rooms().map(function (r) { return '| ' + [r.name, r.job, r.when, r.where].map(fill).join(' | ') + ' |'; }).join('\n') + '\n';
    }
    function item(id) { return id === 'table' ? { id: 'table', name: '세션 구성표', text: table() } : rooms().concat(card.files).filter(function (x) { return x.id === id; })[0]; }
    function row(x, side) {
      return '<button type="button" class="tk-row' + (sel === x.id ? ' on' : '') + '" data-t="' + x.id + '" aria-pressed="' + (sel === x.id) + '"><b>' + esc(fill(x.name)) + '</b><span>' + esc(fill(x.job)) + '</span><small>' + esc(side) + '</small></button>' + (sel === x.id ? '<div class="mb-out tk-doc"></div>' : '');   // 고른 글은 누른 줄 바로 밑에 펼친다
    }
    function draw() {
      var T = [
        { d: ok(), t: '**앱 이름**과 **처음 만들 기능** 적기', h: '아직 없으면 버디챗, 로그인 화면으로 연습해도 돼.' },
        { d: did.pm, t: '**00-총괄**의 첫 부탁 복사하기', h: '구성표에서 00-총괄을 누르고 복사해.' },
        { d: did.handoff, t: '**HANDOFF.md** 틀 복사하기', h: '아래쪽 "방과 방을 잇는 글" 에서 눌러.' }
      ], left = T.filter(function (x) { return !x.d; });
      q('.vs-task').innerHTML = left.length
        ? '<div class="vs-count">할 일 ' + (T.length - left.length + 1) + ' / ' + T.length + '</div><div class="vs-goal">' + CC.mdInline(left[0].t) + '</div><p>' + CC.mdInline(left[0].h) + '</p>'
        : '<div class="vs-goal">네 앱의 템플릿이 준비됐어!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !left.length);
      el.querySelectorAll('[data-sv]').forEach(function (b) { b.setAttribute('aria-pressed', (b.getAttribute('data-sv') === '1') === st.server); });
      if (!item(sel)) sel = card.rooms[0].id;
      q('.tk-list').innerHTML = '<div class="tk-h">세션 구성표</div>' + rooms().map(function (r) { return row(r, r.when + ', ' + r.where); }).join('') +
        '<div class="tk-h">방과 방을 잇는 글</div>' + card.files.map(function (f) { return row(f, f.when); }).join('');
      drawDoc();
      if (!left.length && !finished) { finished = true; if (el.isConnected) CC.confetti(q('.vs-task')); ctx.done({ xp: 25 }); }
    }
    function drawDoc() {
      var x = item(sel), secret = SECRET.test(st.app + '\n' + st.feat);
      q('.tk-doc').innerHTML = '<div class="mb-bar"><b>' + esc(fill(x.name)) + (x.id !== 'table' && card.rooms.indexOf(x) >= 0 ? ' 방의 첫 부탁' : '') + '</b></div><pre>' + esc(fill(x.text)) + '</pre>' +
        '<div class="mb-act"><button type="button" class="btn sm primary" data-c="one"' + (ok() ? '' : ' disabled') + '>복사</button>' +
        (sel === 'table' ? '' : '<button type="button" class="btn sm" data-c="table"' + (ok() ? '' : ' disabled') + '>구성표 전체 복사</button>') + '</div>' +
        '<p class="mb-msg" aria-live="polite">' + (secret ? '<span class="tk-bad">비밀번호나 열쇠처럼 보여. 이 칸에는 이름만 적자.</span>' : ok() ? esc(msg) : '위에 앱 이름과 기능을 적으면 복사할 수 있어.') + '</p>';
    }
    function copy(id) {
      var x = item(id);
      function note(m) { msg = m; draw(); }
      CC.copyText(fill(x.text)).then(function () {
        did[id] = 1;
        note(id === 'table' ? '구성표를 복사했어. docs/PLAN.md 맨 아래에 붙여 달라고 해도 좋아.' : card.rooms.indexOf(x) >= 0 ? '복사했어. 새 방을 열고 붙여 넣어.' : '복사했어. ' + (x.tip || ''));
      }, function () { did[id] = 1; note('복사가 막혔어. 위 글을 드래그해서 복사해 줘.'); });
    }
    el.addEventListener('input', function (e) {
      var k = e.target.getAttribute('data-k'); if (!k) return;
      st[k] = e.target.value; msg = ''; draw();
      try { if (!SECRET.test(st.app + '\n' + st.feat)) localStorage.setItem(KEY, JSON.stringify(st)); } catch (err) { /* 저장 못 해도 계속 쓸 수 있다 */ }
    });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var t = b.getAttribute('data-t'), c = b.getAttribute('data-c'), s = b.getAttribute('data-sv');
      if (t) {
        var y = b.getBoundingClientRect().top;
        sel = t; msg = ''; draw();
        var again = q('[data-t="' + t + '"]');
        if (again) { again.focus({ preventScroll: true }); window.scrollBy(0, again.getBoundingClientRect().top - y); }   // 위에 펼쳐진 글이 접혀도 누른 줄은 제자리에
      } else if (s) {
        st.server = s === '1'; msg = ''; draw();
        try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (err) { /* 위와 같음 */ }
      } else if (c) copy(c === 'table' ? 'table' : sel);
    });
    draw();
    return el;
  };
})();
