/* =========================================================
   동기화 폴더 연습 (카드 type 두 개)
   1) synclab   같은 프로젝트를 OneDrive 안과 밖에 두고, 같은 일을 시켜 비교한다
      card.events = [{ b:'버튼 글자', count?:숫자, inn:'안쪽 결과', out:'바깥쪽 결과', why:'한 줄 설명' }]
   2) pathcheck 폴더 주소를 보고 안전한지 고른다. 마지막엔 내 주소를 붙여 넣어 검사
      card.rounds = [{ p:'주소', a:'ok'|'bad'|'ask', why:'왜' }]
      검사는 이 페이지 안에서만 한다. 적은 주소는 저장하지도, 어디로 보내지도 않는다
   숫자와 문구는 연습용. 진짜 결과는 상황마다 다르다
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;
  function head(card) { return (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>'; }

  CC.cards.synclab = function (card, ctx) {
    var seen = {}, timer = null;
    var el = CC.el('<div>' + head(card) + '<div class="sy-ev">' + card.events.map(function (e, i) { return '<button type="button" class="btn sm" data-i="' + i + '">' + esc(e.b) + '</button>'; }).join('') + '</div>' +
      '<div class="sy"><section class="sy-in"><h3>OneDrive 안</h3><small>C:\\Users\\me\\OneDrive\\문서\\buddy-chat</small><div class="sy-r"></div></section>' +
      '<section class="sy-out"><h3>OneDrive 밖</h3><small>C:\\Users\\me\\projects\\buddy-chat</small><div class="sy-r"></div></section></div><div class="sy-why" aria-live="polite"></div></div>');
    var a = el.querySelector('.sy-in .sy-r'), b = el.querySelector('.sy-out .sy-r'), why = el.querySelector('.sy-why');
    a.innerHTML = b.innerHTML = '<p class="muted">조용해.</p>';
    why.innerHTML = '<p class="muted">위 버튼을 하나씩 눌러 봐.</p>';

    el.querySelector('.sy-ev').addEventListener('click', function (ev) {
      var btn = ev.target.closest('button'); if (!btn) return;
      var i = +btn.getAttribute('data-i'), e = card.events[i], left = e.count || 0;
      clearInterval(timer); seen[i] = 1; btn.classList.add('seen');
      el.querySelectorAll('.sy-ev button').forEach(function (x) { x.classList.toggle('on', x === btn); });
      a.innerHTML = '<p>' + CC.mdInline(e.inn) + '</p>' + (left ? '<div class="sy-bar"><i></i></div><small></small>' : '');
      b.innerHTML = '<p>' + CC.mdInline(e.out) + '</p>';
      why.innerHTML = '<p>' + CC.mdInline(e.why) + '</p>';
      if (left) {
        var bar = a.querySelector('i'), txt = a.querySelector('small'), done = 0;
        timer = setInterval(function () {   // 끝까지 안 가고 느리게 기어가는 막대
          if (!el.isConnected) { clearInterval(timer); return; }
          done = Math.min(left * 0.3, done + left * 0.006);
          bar.style.width = (done / left * 100) + '%';
          txt.textContent = '올리는 중, 남은 파일 ' + Math.round(left - done).toLocaleString('ko-KR') + '개';
          if (done >= left * 0.3) clearInterval(timer);
        }, 90);
      }
      if (Object.keys(seen).length === card.events.length) {
        why.innerHTML += '<p class="ok">' + CC.mdInline(card.done || '') + '</p>'; ctx.done({ xp: 15 });
      }
    });
    return el;
  };

  var NAME = { ok: '안전해', bad: '위험해', ask: '설정을 봐야 알아' };
  function judge(raw) {
    var p = raw.trim().replace(/^["']|["']$/g, '');
    if (!/[\\/]|^~/.test(p)) return ['', '폴더 **주소**가 아닌 것 같아. `C:\\` 나 `/Users/` 로 시작하는 줄을 붙여 넣어 봐.'];
    if (/onedrive/i.test(p)) return ['bad', '주소에 **OneDrive** 가 들어 있어. 뒤에 나오는 "안전하게 이사하기" 카드를 보자.'];
    if (/mobile documents|clouddocs|icloud/i.test(p)) return ['bad', '**iCloud Drive** 안이야. 뒤에 나오는 "안전하게 이사하기" 카드를 보자.'];
    if (/dropbox|google ?drive|구글 ?드라이브|cloudstorage/i.test(p)) return ['bad', '**클라우드 동기화 폴더** 안이야. OneDrive와 똑같은 문제가 생겨.'];
    if (/^(\/Users\/[^\/]+|~)\/(Desktop|Documents)(\/|$)/i.test(p)) return ['ask', '맥은 주소만 봐선 몰라. **시스템 설정, 내 이름, iCloud** 에서 "데스크탑 및 문서 폴더" 가 켜져 있는지 봐.'];
    return ['ok', '주소에 클라우드 폴더 이름이 없어. 탐색기에서 파일 옆에 **구름 표시**도 없으면 이대로 써도 돼.'];
  }

  CC.cards.pathcheck = function (card, ctx) {
    var i = 0;
    var el = CC.el('<div>' + head(card) + '<div class="nl pc"></div></div>'), box = el.querySelector('.pc');
    function round() {
      var r = card.rounds[i];
      if (!r) return mine();
      box.innerHTML = '<div class="vs-count">주소 ' + (i + 1) + ' / ' + card.rounds.length + '</div><div class="pc-p">' + esc(r.p) + '</div><div class="pc-btn">' +
        ['ok', 'bad', 'ask'].map(function (k) { return '<button type="button" class="btn sm" data-a="' + k + '">' + NAME[k] + '</button>'; }).join('') + '</div><div class="nl-why" aria-live="polite"></div>';
    }
    function mine() {
      box.innerHTML = '<div class="nl-say">이제 네 프로젝트 차례야</div><p>폴더 주소를 붙여 넣어 봐. 이 페이지 안에서만 검사하고, 저장하거나 보내지 않아.</p>' +
        '<label class="nl-in"><span aria-hidden="true">📁</span><input type="text" aria-label="내 폴더 주소" placeholder="C:\\Users\\..." autocomplete="off" autocapitalize="off" spellcheck="false"></label><div class="nl-why" aria-live="polite"></div>' +
        '<details><summary>주소는 어디서 복사해?</summary><p>' + CC.mdInline(card.how || '') + '</p></details>';
      ctx.done({ xp: 20 });
    }
    box.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('pc-next')) { i++; round(); return; }
      var r = card.rounds[i], k = b.getAttribute('data-a'), w = box.querySelector('.nl-why');
      if (k !== r.a) { b.disabled = true; w.innerHTML = '<p>아쉬워. ' + CC.mdInline(r.hint || '주소를 한 칸씩 끊어서 읽어 봐.') + '</p>'; return; }
      box.querySelectorAll('.pc-btn button').forEach(function (x) { x.disabled = true; }); b.classList.add('hit'); CC.confetti(b);
      w.innerHTML = '<p class="ok">맞아!</p><p>' + CC.mdInline(r.why) + '</p>';
      box.appendChild(CC.el('<button type="button" class="btn primary pc-next">' + (i + 1 < card.rounds.length ? '다음 주소' : '내 폴더 검사하기') + '</button>'));
    });
    box.addEventListener('input', function (e) {
      var v = e.target.value, w = box.querySelector('.nl-why'); if (!v.trim()) { w.innerHTML = ''; return; }
      var j = judge(v); w.innerHTML = '<p class="pc-' + (j[0] || 'none') + '">' + (j[0] ? '<strong>' + NAME[j[0]] + '.</strong> ' : '') + CC.mdInline(j[1]) + '</p>';
    });
    round();
    return el;
  };
})();
