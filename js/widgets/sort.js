/* =========================================================
   분류 게임 — 카드를 알맞은 상자로 끌어다 놓기
   PC: 드래그 앤 드롭 / 폰: 카드 탭 → 상자 탭
   CC.sortGame(container, { buckets:[{id,label}], items:[{text,bucket}], done:'완료 메시지', onDone(){} })
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};

  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }

  CC.sortGame = function (container, cfg) {
    var items = shuffle(cfg.items.map(function (it, i) { return { text: it.text, bucket: it.bucket, hint: it.hint, i: i, placed: false }; }));
    var picked = null, left = items.length;

    container.innerHTML =
      '<div class="sort-pool" aria-label="아직 안 놓은 카드"></div>' +
      '<div class="sort-buckets">' + cfg.buckets.map(function (b) {
        return '<div class="bucket" data-b="' + b.id + '" tabindex="0" role="button" aria-label="' + CC.esc(b.label) + ' 상자"><div class="bhead">' + CC.esc(b.label) + '</div><div class="bitems"></div></div>';
      }).join('') + '</div><div class="sort-msg"></div>';

    var pool = container.querySelector('.sort-pool'), msg = container.querySelector('.sort-msg');

    items.forEach(function (it) {
      var el = CC.el('<div class="sort-item" draggable="true" tabindex="0" role="button">' + CC.mdInline(it.text) + '</div>');
      it.el = el;
      pool.appendChild(el);
      el.addEventListener('dragstart', function (e) { if (it.placed) { e.preventDefault(); return; } picked = it; e.dataTransfer.setData('text/plain', String(it.i)); e.dataTransfer.effectAllowed = 'move'; });
      el.addEventListener('dragend', function () { if (picked === it) picked = null; });
      el.addEventListener('click', function () { if (!it.placed) pick(it); });
      el.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && !it.placed) { e.preventDefault(); pick(it); } });
    });

    function pick(it) {
      items.forEach(function (x) { x.el.classList.remove('picked'); });
      picked = picked === it ? null : it;
      if (picked) it.el.classList.add('picked');
      container.querySelectorAll('.bucket').forEach(function (b) { b.classList.toggle('armed', !!picked); });
      msg.className = 'sort-msg'; msg.textContent = picked ? '이제 넣을 상자를 눌러!' : '';
    }

    function drop(bucketEl) {
      if (!picked) return;
      var it = picked, bid = bucketEl.getAttribute('data-b');
      picked = null;
      container.querySelectorAll('.bucket').forEach(function (b) { b.classList.remove('armed', 'over'); });
      it.el.classList.remove('picked');
      if (it.bucket === bid) {
        it.placed = true; left--;
        it.el.classList.add('placed'); it.el.setAttribute('draggable', 'false');
        bucketEl.querySelector('.bitems').appendChild(it.el);
        msg.className = 'sort-msg good'; msg.textContent = left ? '좋아! 남은 카드 ' + left + '장' : '';
        if (!left) {
          msg.innerHTML = '🎉 ' + CC.mdInline(cfg.done || '전부 맞혔어!');
          CC.confetti(container);
          cfg.onDone && cfg.onDone();
        }
      } else {
        it.el.classList.remove('nope'); void it.el.offsetWidth; it.el.classList.add('nope');
        msg.className = 'sort-msg bad';
        if (it.hint) msg.innerHTML = '🤔 ' + CC.mdInline(it.hint); else msg.textContent = '음… 다른 상자일 것 같아. 다시 생각해 봐!';
      }
    }

    container.querySelectorAll('.bucket').forEach(function (b) {
      b.addEventListener('dragover', function (e) { e.preventDefault(); b.classList.add('over'); });
      b.addEventListener('dragleave', function () { b.classList.remove('over'); });
      b.addEventListener('drop', function (e) { e.preventDefault(); b.classList.remove('over'); drop(b); });
      b.addEventListener('click', function () { drop(b); });
      b.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); drop(b); } });
    });
  };
})();
