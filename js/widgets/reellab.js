/* =========================================================
   릴스 한 장면씩 뜯어보기 (카드 type 'reellab')
   card.scenes = [{ pic:'화면 그림', cap:'영상 자막', q:'질문', options:[], answer:0, back:'실제 그림', real:'실제로는', why:'설명', no:'틀렸을 때' }]
   지어낸 연습용 영상이다. 실제 사람이나 채널을 흉내 내지 않는다.
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;

  CC.cards.reellab = function (card, ctx) {
    var i = 0, open = false, wrong = {};
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="rl"><div class="rl-phone"></div><div class="rl-side" aria-live="polite"></div></div></div>');
    var q = function (s) { return el.querySelector(s); };

    function draw() {
      var s = card.scenes[i], n = card.scenes.length;
      if (!s) {
        q('.rl-phone').innerHTML = '<div class="rl-bars">' + card.scenes.map(function () { return '<i class="on"></i>'; }).join('') + '</div><div class="rl-pic">🔎</div><p class="rl-cap">다 뜯어봤다!</p>';
        q('.rl-side').innerHTML = '<div class="vs-goal">벗겨 낸 진짜 모습</div><ul class="rl-sum">' + card.scenes.map(function (x) { return '<li><s>' + esc(x.cap) + '</s><b>' + CC.mdInline(x.real) + '</b></li>'; }).join('') + '</ul><p>' + CC.mdInline(card.done || '') + '</p>';
        return;
      }
      q('.rl-phone').innerHTML = '<div class="rl-bars">' + card.scenes.map(function (x, k) { return '<i class="' + (k <= i ? 'on' : '') + '"></i>'; }).join('') + '</div>' +
        '<span class="rl-tag">' + (open ? '실제로는' : '지어낸 연습용 영상') + '</span><div class="rl-pic">' + (open ? s.back : s.pic) + '</div><p class="rl-cap">' + (open ? CC.mdInline(s.real) : esc(s.cap)) + '</p>';
      q('.rl-phone').classList.toggle('real', open);
      q('.rl-side').innerHTML = '<div class="vs-count">장면 ' + (i + 1) + ' / ' + n + '</div><div class="vs-goal">' + CC.mdInline(s.q) + '</div>' +
        s.options.map(function (o, k) { return '<button type="button" class="rl-opt' + (open && k === s.answer ? ' ok' : wrong[k] ? ' no' : '') + '" data-o="' + k + '"' + (open || wrong[k] ? ' disabled' : '') + '>' + esc(o) + '</button>'; }).join('') +
        '<div class="rl-why">' + (open ? CC.md(s.why) + '<button type="button" class="btn primary" data-next>' + (i + 1 < n ? '다음 장면' : '모아 보기') + '</button>' : Object.keys(wrong).length ? '<p class="no">' + CC.mdInline(s.no || '화면에 보이는 것만 다시 봐.') + '</p>' : '') + '</div>';
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.hasAttribute('data-next')) {
        i++; open = false; wrong = {}; draw();
        var top = q('.rl').getBoundingClientRect().top;
        if (top < 60) window.scrollBy({ top: top - 70, behavior: 'smooth' });
        if (i >= card.scenes.length) { CC.confetti(q('.rl-phone')); ctx.done({ xp: 20 }); }
        return;
      }
      var o = b.getAttribute('data-o'); if (o === null) return;
      if (+o === card.scenes[i].answer) open = true; else wrong[o] = 1;
      draw();
    });
    draw();
    return el;
  };
})();
