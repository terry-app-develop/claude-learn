/* =========================================================
   필요할 때 하나씩 담는 공구함 (카드 type 'kitlab')
   card.tools  = [{ id, e:'그림', name, cost:'무료' 등, d:'한 줄 설명', no:'아직 필요 없을 때 하는 말' }]
   card.have   = ['이미 가진 도구 id']
   card.rounds = [{ say:'지금 하고 싶은 일', need:['이번에 담을 id'], ok:'담은 뒤 설명' }]
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;

  CC.cards.kitlab = function (card, ctx) {
    var i = 0, have = (card.have || []).slice(), got = [];
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="vs-task" aria-live="polite"></div><div class="kt-msg" aria-live="polite"></div><div class="kt"></div><div class="kt-box"></div></div>');
    var q = function (s) { return el.querySelector(s); };
    function tool(id) { return card.tools.filter(function (t) { return t.id === id; })[0]; }
    function owned(id) { return have.indexOf(id) >= 0; }

    function draw() {
      var r = card.rounds[i], left = r ? r.need.filter(function (x) { return !owned(x); }).length : 0;
      q('.vs-task').innerHTML = r
        ? '<div class="vs-count">하고 싶은 일 ' + (i + 1) + ' / ' + card.rounds.length + '</div><div class="vs-goal">' + CC.mdInline(r.say) + '</div><p>' + (left ? '새로 필요한 도구 ' + left + '개를 담아 봐.' : '다 담았어!') + '</p>' + (left ? '' : '<button type="button" class="btn sm primary kt-next">' + (i + 1 < card.rounds.length ? '다음 할 일' : '공구함 완성') + '</button>')
        : '<div class="vs-goal">공구함 완성!</div><p>' + CC.mdInline(card.done || '') + '</p>';
      q('.vs-task').classList.toggle('ok', !r);
      q('.kt').innerHTML = card.tools.map(function (t) {
        var o = owned(t.id);
        return '<button type="button" data-t="' + t.id + '"' + (o || !r ? ' disabled' : '') + ' class="' + (o ? 'on' : '') + '"><span class="kt-e" aria-hidden="true">' + t.e + '</span><span class="kt-n"><b>' + esc(t.name) + '</b><small>' + esc(t.d) + '</small></span><em>' + (o ? '담음' : esc(t.cost)) + '</em></button>';
      }).join('');
      q('.kt-box').textContent = '공구함: ' + have.map(function (x) { return tool(x).name; }).join(', ');
    }
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      if (b.classList.contains('kt-next')) {
        i++; got = []; q('.kt-msg').innerHTML = ''; draw();
        if (i >= card.rounds.length) { CC.confetti(q('.vs-task')); ctx.done({ xp: 20 }); }
        return;
      }
      var id = b.getAttribute('data-t'), r = card.rounds[i]; if (!id || !r) return;
      if (r.need.indexOf(id) < 0) {   // 폰에서는 목록이 길어서 누른 자리에 바로 이유를 보여 준다
        q('.kt-msg').innerHTML = ''; b.classList.add('no'); b.querySelector('small').textContent = '지금은 짐이야. ' + tool(id).no; return;
      }
      have.push(id); got.push(id); draw();
      var all = r.need.every(owned);
      q('.kt-msg').innerHTML = '<p class="ok">' + (all ? CC.mdInline(r.ok) : '좋아! 하나 더 필요해.') + '</p>';
      var box = q('.vs-task').getBoundingClientRect();
      if (all && box.top < 60) window.scrollBy({ top: box.top - 70, behavior: 'smooth' });
    });
    draw();
    return el;
  };
})();
