/* =========================================================
   localhost와 배포 연습판 (카드 type 'weblab')
   왼쪽: 내 컴퓨터(서버 켜기, 코드 고치기, 배포) / 오른쪽: 두 기기의 브라우저
   card.tasks = [{ on:'이벤트', t:'할 일', why:'왜', tip:'막혔을 때' }]
   이벤트: refused(서버 꺼진 채 열기) · local(내 컴퓨터에서 열림) · friend-local(친구 폰에서 localhost)
          · public(친구 폰에서 공개 주소) · stale(고쳤는데 친구 폰은 옛날 화면) · fresh(다시 배포해 새 화면) · alone(서버를 꺼도 공개 주소는 열림)
   주소는 모두 연습용. buddy-chat.example 의 .example 은 예시 전용 이름이라 진짜 사이트가 없다
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc, LOCAL = 'localhost:3000', PUB = 'buddy-chat.example';

  CC.cards.weblab = function (card, ctx) {
    var st = { on: false, v: 1, pub: 0, who: 'me', step: 0, view: { me: null, fr: null } };
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div>' +
      '<div class="wl"><section class="wl-pc"><h3>내 컴퓨터</h3><div class="wl-row"><span class="wl-dot"></span><span class="wl-srv"></span></div>' +
      '<button type="button" class="btn sm" data-do="srv"></button><button type="button" class="btn sm" data-do="edit">코드 고치기</button><button type="button" class="btn sm" data-do="pub">배포하기</button>' +
      '<dl class="wl-ver"></dl></section>' +
      '<section class="wl-br"><div class="seg" role="group" aria-label="누가 열어 볼까"><button type="button" data-who="me">내 컴퓨터</button><button type="button" data-who="fr">친구 폰</button></div>' +
      '<form class="wl-bar"><input type="text" aria-label="주소" autocomplete="off" autocapitalize="off" spellcheck="false"><button type="submit" class="btn sm">열기</button></form>' +
      '<div class="wl-chips"><button type="button" data-url="' + LOCAL + '">' + LOCAL + '</button><button type="button" data-url="' + PUB + '">' + PUB + '</button></div>' +
      '<div class="wl-page" aria-live="polite"></div></section></div></div>');
    var q = function (s) { return el.querySelector(s); }, inp = q('.wl-bar input');

    function task() {
      var t = card.tasks[st.step], n = card.tasks.length;
      q('.vs-task').innerHTML = t
        ? '<div class="vs-count">할 일 ' + (st.step + 1) + ' / ' + n + '</div><div class="vs-goal">' + CC.mdInline(t.t) + '</div><p>' + CC.mdInline(t.why) + '</p><details><summary>어떻게 하는지 모르겠어</summary><p>' + CC.mdInline(t.tip) + '</p></details>'
        : '<div class="vs-goal">' + n + '개 전부 성공!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !t);
    }
    function fire(ev) {
      var t = card.tasks[st.step]; if (!t || ev.indexOf(t.on) < 0) return;
      st.step++; CC.confetti(q('.vs-task')); task();
      if (st.step >= card.tasks.length) ctx.done({ xp: 20 });
    }
    function site(v) { return '<div class="wl-site v' + (v > 1 ? 2 : 1) + '"><b>버디챗</b><p>' + (v > 1 ? '안녕! 오늘도 반가워' : '버디챗에 오신 것을 환영합니다') + '</p><small>버전 ' + v + '</small></div>'; }
    function fail(code, why) { return '<div class="wl-fail"><b>사이트에 연결할 수 없음</b><small>' + code + '</small><p>' + CC.mdInline(why) + '</p></div>'; }

    // 지금 보고 있는 기기에서 주소를 연다
    function open(raw) {
      var u = String(raw || '').trim().toLowerCase().replace(/^https?:\/\//, '').replace(/\/.*$/, ''), me = st.who === 'me', ev = [], h;
      if (!u) { inp.focus(); return; }
      if (/^(localhost|127\.0\.0\.1)(:\d+)?$/.test(u)) {
        var port = (u.split(':')[1] || '80');
        if (!me) { h = fail('ERR_CONNECTION_REFUSED', '친구 폰의 localhost는 **친구 폰 자신**이야. 거기엔 버디챗 서버가 없어.'); ev.push('friend-local'); }
        else if (port !== '3000') h = fail('ERR_CONNECTION_REFUSED', '**' + esc(port) + '번 문** 뒤에는 아무도 없어. 버디챗은 3000번이야.');
        else if (!st.on) { h = fail('ERR_CONNECTION_REFUSED', '주소는 맞는데 **서버가 꺼져 있어.**'); ev.push('refused'); }
        else { h = site(st.v); ev.push('local'); }
      } else if (u === PUB) {
        if (!st.pub) h = fail('ERR_NAME_NOT_RESOLVED', '아직 **배포를 안 해서** 이런 주소가 세상에 없어.');
        else {
          h = site(st.pub); if (!st.on) ev.push('alone');
          if (!me) { ev.push('public'); if (st.v > st.pub) ev.push('stale'); if (st.pub > 1 && st.pub === st.v) ev.push('fresh'); }
        }
      } else h = fail('연습장에 없는 주소', '아래 주소 두 개 중에 골라 봐.');
      st.view[st.who] = { u: u, h: h }; draw(); fire(ev);
    }
    function draw() {
      q('.wl-dot').classList.toggle('on', st.on);
      q('.wl-srv').innerHTML = st.on ? '서버 켜짐, <code>' + LOCAL + '</code>' : '서버 꺼짐';
      q('[data-do="srv"]').textContent = st.on ? '서버 끄기' : '서버 켜기';
      q('[data-do="pub"]').textContent = st.pub ? '다시 배포하기' : '배포하기';
      q('[data-do="pub"]').disabled = st.pub === st.v;
      q('.wl-ver').innerHTML = '<dt>내 컴퓨터의 코드</dt><dd>버전 ' + st.v + '</dd><dt>세상에 공개된 것</dt><dd>' + (st.pub ? '버전 ' + st.pub : '아직 없음') + '</dd>';
      el.querySelectorAll('[data-who]').forEach(function (b) { var on = b.getAttribute('data-who') === st.who; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      var v = st.view[st.who]; if (document.activeElement !== inp || v) inp.value = v ? v.u : inp.value;
      q('.wl-page').classList.toggle('phone', st.who === 'fr');
      q('.wl-page').innerHTML = v ? v.h : '<p class="wl-empty">주소를 고르거나 직접 쳐 봐.</p>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var d = b.getAttribute('data-do'), w = b.getAttribute('data-who'), u = b.getAttribute('data-url');
      if (u) return open(u);
      if (w) { st.who = w; if (!st.view[w]) inp.value = ''; draw(); return; }
      if (!d) return;
      if (d === 'srv') st.on = !st.on;
      if (d === 'edit') st.v++;   // 몇 번이고 고칠 수 있어야 순서를 앞질러도 막히지 않는다
      if (d === 'pub') st.pub = st.v;
      // 서버나 코드가 바뀌면 열려 있던 화면은 옛날 것이라 새로 열게 한다
      st.view = { me: null, fr: null }; draw();
      q('.wl-page').innerHTML = '<p class="wl-empty">' + { srv: st.on ? '서버를 켰어.' : '서버를 껐어.', edit: '인사말을 고쳤어.', pub: '인터넷에 올렸어.' }[d] + ' 주소를 다시 열어 봐.</p>';
    });
    q('.wl-bar').addEventListener('submit', function (e) { e.preventDefault(); open(inp.value); });
    task(); draw();
    return el;
  };
})();
