/* =========================================================
   누구에게 맡길까: 고르면 대가를 막대로 비교 (카드 type 'splitlab')
   card.who    = [{ id, e:'그림', name, sub }]
   card.meters = ['막대 이름', ...]                 (막대는 짧을수록 좋음)
   card.rounds = [{ say:'할 일', best:'who id', r:{ whoId:{ m:[0~100, ...], say:'결과' } } }]
   막대 길이는 연습용으로 정한 값이고 진짜로 잰 숫자가 아님
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;

  CC.cards.splitlab = function (card, ctx) {
    var i = 0, pick = null;
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="sl-who"></div><div class="sl-out" aria-live="polite"></div></div>');
    var q = function (s) { return el.querySelector(s); };

    function draw() {
      var r = card.rounds[i];
      q('.vs-task').innerHTML = r
        ? '<div class="vs-count">할 일 ' + (i + 1) + ' / ' + card.rounds.length + '</div><div class="vs-goal">' + CC.mdInline(r.say) + '</div>'
        : '<div class="vs-goal">인사 배치 끝!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !r);
      q('.sl-who').innerHTML = !r ? '' : card.who.map(function (w) {
        return '<button type="button" data-w="' + w.id + '" aria-pressed="' + (pick === w.id) + '" class="' + (pick === w.id ? 'on' : '') + '"><span aria-hidden="true">' + w.e + '</span><b>' + esc(w.name) + '</b><small>' + esc(w.sub) + '</small></button>';
      }).join('');
      if (!r || !pick) { q('.sl-out').innerHTML = ''; return; }
      var good = pick === r.best, res = r.r[pick];
      q('.sl-out').innerHTML = card.meters.map(function (m, k) {
        var v = res.m[k];
        return '<div class="sl-m"><span>' + esc(m) + '</span><i><u class="' + (v > 60 ? 'hi' : '') + '" style="width:' + v + '%"></u></i><em>' + (v > 60 ? '많음' : v > 30 ? '보통' : '적음') + '</em></div>';
      }).join('') + '<p class="' + (good ? 'ok' : 'no') + '">' + CC.mdInline(res.say) + '</p>' +
        (good ? '<button type="button" class="btn sm primary sl-next">' + (i + 1 < card.rounds.length ? '다음 할 일' : '배치 끝내기') + '</button>'
              : '<p class="sl-tip">다른 사람도 눌러서 막대를 비교해 봐.</p>');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('sl-next')) {
        i++; pick = null; draw();
        if (i >= card.rounds.length) { CC.confetti(q('.vs-task')); ctx.done({ xp: 20 }); }
        var top = q('.vs-task').getBoundingClientRect().top;
        if (top < 60) window.scrollBy({ top: top - 70, behavior: 'smooth' });
        return;
      }
      var w = b.getAttribute('data-w'); if (!w) return;
      pick = w; draw();
      var again = q('[data-w="' + w + '"]'); if (again) again.focus({ preventScroll: true });
    });
    draw();
    return el;
  };
})();
