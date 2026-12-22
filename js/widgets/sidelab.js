/* =========================================================
   어질러진 사이드바 정리하기 (카드 type 'sidelab')
   card.rows = [{ id, title, app:'폴더 이름', day:'오늘' 등, what:'무슨 방인지', busy:하는 중, dirty:commit 안 함,
                  need:[[/정규식/, '없을 때 힌트'], ...] (있으면 이름을 바꿔야 하는 방) }]
   메뉴 글자(Group and sort, Folder, Status, Archive, Unarchive, View all, Archived)는 앱과 공식 문서에서 확인한 것
   모양은 배우기 쉽게 단순하게 그린 것이고 진짜 앱과 똑같지는 않음
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;
  var GROUPS = [['date', 'Date'], ['state', 'Status'], ['project', 'Folder']];

  CC.cards.sidelab = function (card, ctx) {
    var rows = card.rows.map(function (r) { var o = {}; for (var k in r) o[k] = r[k]; o.named = !r.need; return o; });
    var st = { sel: null, group: 'date', menu: false, tab: 'active', back: false, msg: '' }, finished = false;
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="sb"><div class="sb-list"></div><div class="sb-room"></div></div></div>');
    var q = function (s) { return el.querySelector(s); };
    function row(id) { return rows.filter(function (r) { return r.id === id; })[0]; }
    function arch(id) { return row(id).arch; }

    var TASKS = [
      { t: '이름만 봐선 모르겠는 방 **세 개**에 이름표 붙이기', h: '방을 누르면 무슨 방인지 나와. **앱 이름 + 하는 일**로 적어 봐.', ok: function () { return rows.every(function (r) { return r.named; }); } },
      { t: '**폴더별로** 묶기', h: '목록 위의 **Group and sort** 를 눌러.', ok: function () { return st.group === 'project'; } },
      { t: '일이 끝난 방 **두 개** 보관하기', h: '방을 눌러서 다 끝났는지 읽어 보고 **Archive.**', ok: function () { return arch('test') && (arch('friend') || st.back); } },
      { t: '**로고 방**도 안전하게 보관하기', h: '보관하기 전에 저장 안 한 작업이 있는지 봐.', ok: function () { return arch('logo'); } },
      { t: '보관한 **친구 추가 방** 다시 꺼내기', h: '맨 아래 **View all** 에서 **Archived** 를 열어.', ok: function () { return st.back; } }
    ];

    function list() {
      if (st.tab === 'archived') {
        var a = rows.filter(function (r) { return r.arch; });
        return '<div class="sb-top"><b>Archived</b><button type="button" data-a="active">목록으로</button></div>' + (a.length ? a.map(item).join('') : '<p class="sb-none">보관한 방이 아직 없어.</p>');
      }
      var live = rows.filter(function (r) { return !r.arch; }), keys = [];
      function key(r) { return st.group === 'date' ? r.day : st.group === 'project' ? r.app : r.busy ? '하는 중' : '끝남'; }
      live.forEach(function (r) { if (keys.indexOf(key(r)) < 0) keys.push(key(r)); });
      return '<div class="sb-top"><b>Sessions</b><button type="button" data-a="menu" aria-expanded="' + st.menu + '">Group and sort</button></div>' +
        (st.menu ? '<div class="sb-menu"><small>Group by</small>' + GROUPS.map(function (g) { return '<button type="button" data-g="' + g[0] + '" aria-pressed="' + (st.group === g[0]) + '">' + g[1] + (st.group === g[0] ? ' ✓' : '') + '</button>'; }).join('') + '</div>' : '') +
        keys.map(function (k) { return '<div class="sb-h">' + esc(k) + '</div>' + live.filter(function (r) { return key(r) === k; }).map(item).join(''); }).join('') +
        '<button type="button" class="sb-all" data-a="archived">View all</button>';
    }
    function item(r) { return '<button type="button" class="sb-row' + (st.sel === r.id ? ' on' : '') + '" data-r="' + r.id + '"><i class="' + (r.busy ? 'busy' : '') + '" aria-hidden="true"></i><span>' + esc(r.title) + '</span></button>'; }
    function room() {
      var r = st.sel && row(st.sel);
      if (!r) return '<p class="sb-none">' + CC.mdInline(st.msg || '방을 하나 눌러 봐.') + '</p>';
      return '<label>방 이름<input type="text" maxlength="40" autocomplete="off" spellcheck="false"></label>' +
        '<p>' + CC.mdInline(r.what) + '</p><div class="sb-btn"><button type="button" class="btn sm" data-a="rename">이름 바꾸기</button>' +
        (r.dirty ? '<button type="button" class="btn sm" data-a="commit">commit 부탁하기</button>' : '') +
        '<button type="button" class="btn sm" data-a="arch">' + (r.arch ? 'Unarchive' : 'Archive') + '</button></div><div class="sb-msg">' + (st.msg ? CC.mdInline(st.msg) : '') + '</div>';
    }
    function draw(keep) {
      var left = TASKS.filter(function (t) { return !t.ok(); }), t = left[0];
      q('.vs-task').innerHTML = t && !finished
        ? '<div class="vs-count">할 일 ' + (TASKS.length - left.length) + ' / ' + TASKS.length + ' 완료</div><div class="vs-goal">' + CC.mdInline(t.t) + '</div><p>' + CC.mdInline(t.h) + '</p>'
        : '<div class="vs-goal">정리 끝!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.sb-list').innerHTML = list();
      q('.sb-room').innerHTML = room();
      var inp = q('.sb-room input'); if (inp) inp.value = keep !== undefined ? keep : row(st.sel).title;
      if (!t && !finished) { finished = true; draw(); q('.vs-task').classList.add('ok'); CC.confetti(q('.vs-task')); ctx.done({ xp: 20 }); }
    }
    function rename() {
      var r = row(st.sel), v = q('.sb-room input').value.trim();
      if (v.length < 2) { st.msg = '두 글자는 넘게 적어 줘.'; return draw(v); }
      var miss = (r.need || []).filter(function (n) { return !n[0].test(v); })[0];
      if (miss) { st.msg = miss[1]; return draw(v); }
      r.title = v; r.named = true; st.msg = '좋아! 이제 목록만 봐도 알겠어.'; draw();
    }
    function archive() {
      var r = row(st.sel);
      if (r.arch) { r.arch = false; if (r.id === 'friend') st.back = true; st.tab = 'active'; st.msg = '돌아왔어! 나눈 대화도 그대로야. **보관은 지우는 게 아니야.**'; return draw(); }
      if (r.busy) { st.msg = '아직 **하는 중**인 방이야. 끝난 다음에 보관하자.'; return draw(); }
      if (r.dirty) { st.msg = '잠깐! 저장 안 한 작업이 있어. 이대로 **Archive anyway** 를 고르면 그 작업이 버려져. **commit 먼저!**'; return draw(); }
      r.arch = true; st.sel = null; st.msg = '**' + r.title + '** 방을 보관했어.'; draw();
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var a = b.getAttribute('data-a'), g = b.getAttribute('data-g'), id = b.getAttribute('data-r');
      if (id) {
        st.sel = id; st.msg = ''; st.menu = false; draw();
        // 폰에서는 방 설명이 목록 아래에 있어서 보이는 곳까지 내려 준다
        var box = q('.sb-room').getBoundingClientRect();
        if (box.bottom > window.innerHeight) window.scrollBy({ top: box.bottom - window.innerHeight + 12, behavior: 'smooth' });
      }
      else if (g) { st.group = g; st.menu = false; draw(); }
      else if (a === 'menu') { st.menu = !st.menu; draw(); }
      else if (a === 'archived' || a === 'active') { st.tab = a; st.sel = null; st.msg = ''; st.menu = false; draw(); }
      else if (a === 'rename') rename();
      else if (a === 'commit') { row(st.sel).dirty = false; st.msg = '세이브 완료! 이제 보관해도 안전해.'; draw(); }
      else if (a === 'arch') archive();
    });
    el.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing && e.target.matches('.sb-room input')) { e.preventDefault(); rename(); } });
    draw();
    return el;
  };
})();
