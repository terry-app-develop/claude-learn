/* =========================================================
   퀴즈 엔진
   CC.quiz.one(container, q, opts)  : 한 문제 (중간 퀴즈) — 맞힐 때까지 다시 풀 수 있음
   CC.quiz.boss(container, card, opts): 여러 문제 연속 (보스 퀴즈) — 통과 점수 넘으면 성공
   q = { q, options[], answer, explain, back }
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var KEYS = ['A', 'B', 'C', 'D', 'E'];

  function renderQuestion(box, q, onPick) {
    box.innerHTML =
      '<div class="quiz-q">' + CC.mdInline(q.q) + '</div>' +
      '<div class="quiz-opts">' + q.options.map(function (o, i) {
        return '<button type="button" class="quiz-opt" data-i="' + i + '"><span class="key">' + KEYS[i] + '</span><span>' + CC.mdInline(o) + '</span></button>';
      }).join('') + '</div><div class="fb"></div>';
    box.querySelectorAll('.quiz-opt').forEach(function (b) {
      b.addEventListener('click', function () {
        var i = +b.getAttribute('data-i');
        var ok = i === q.answer;
        box.querySelectorAll('.quiz-opt').forEach(function (x) { x.disabled = true; });
        b.classList.add(ok ? 'correct' : 'wrong');
        if (ok) CC.confetti(b);
        onPick(ok, b);
      });
    });
  }

  var PRAISE = ['정답! 👏', '맞았어! 🎯', '완벽해! ✨', '오, 제대로 알고 있네! 💪'];
  var CHEER = ['아쉽다! 괜찮아 🙂', '거의 다 왔어!', '헷갈릴 만해 🙂'];
  function pick(arr) { return arr[Math.floor(Math.random() * arr.length)]; }

  CC.quiz = {
    one: function (container, q, opts) {
      opts = opts || {};
      function run() {
        renderQuestion(container, q, function (ok) {
          var fb = container.querySelector('.fb');
          fb.innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '">' +
            '<div class="ftitle">' + (ok ? pick(PRAISE) : pick(CHEER)) + '</div>' +
            // 틀렸을 땐 정답을 바로 알려주지 않고 힌트만 (다시 풀 의미가 있도록)
            '<div>' + CC.md(ok ? q.explain : (q.hint || '관련 카드를 다시 보고 오거나, 한 번 더 골라 봐!')) + '</div>' +
            (ok ? '' : '<div class="factions"><button type="button" class="btn sm primary retry">다시 풀기</button>' +
              (q.back != null && opts.onBack ? '<button type="button" class="btn sm back">📖 관련 카드 다시 보기</button>' : '') + '</div>') +
            '</div>';
          if (ok) { opts.onCorrect && opts.onCorrect(); }
          else {
            fb.querySelector('.retry').addEventListener('click', run);
            var bk = fb.querySelector('.back');
            if (bk) bk.addEventListener('click', function () { opts.onBack(q.back); });
          }
        });
      }
      run();
    },

    boss: function (container, card, opts) {
      opts = opts || {};
      var qs = card.questions, pass = card.pass || Math.ceil(qs.length * 0.75);
      var i = 0, score = 0;
      function head() {
        return '<div class="boss-head"><span class="chip warn">문제 ' + (i + 1) + ' / ' + qs.length + '</span>' +
          '<span class="chip good">맞힘 ' + score + '</span></div>';
      }
      function step() {
        if (i >= qs.length) return finish();
        var wrap = CC.el('<div>' + head() + '<div class="qbox"></div></div>');
        container.innerHTML = ''; container.appendChild(wrap);
        var q = qs[i];
        renderQuestion(wrap.querySelector('.qbox'), q, function (ok) {
          if (ok) score++;
          var fb = wrap.querySelector('.fb');
          fb.innerHTML = '<div class="feedback ' + (ok ? 'good' : 'bad') + '"><div class="ftitle">' + (ok ? pick(PRAISE) : '정답은 ' + KEYS[q.answer] + '!') + '</div>' +
            '<div>' + CC.md(q.explain) + '</div><div class="factions"><button type="button" class="btn sm primary nx">' + (i + 1 < qs.length ? '다음 문제 →' : '결과 보기') + '</button></div></div>';
          wrap.querySelector('.boss-head').outerHTML = head();
          var nx = fb.querySelector('.nx');
          nx.focus();
          nx.addEventListener('click', function () { i++; step(); });
        });
      }
      function finish() {
        var ok = score >= pass;
        container.innerHTML = '<div class="boss-result"><div class="big">' + (ok ? '🏆' : '💪') + '</div>' +
          '<h3>' + score + ' / ' + qs.length + ' 정답</h3>' +
          '<p class="muted">' + (ok ? '보스 클리어! 배지를 받았어.' : pass + '개 이상 맞히면 통과야. 한 번 더 가보자!') + '</p>' +
          (ok ? '' : '<button type="button" class="btn primary again">다시 도전</button>') + '</div>';
        if (ok) { CC.confetti(container.querySelector('.big')); opts.onPass && opts.onPass(score); }
        else container.querySelector('.again').addEventListener('click', function () { i = 0; score = 0; step(); });
      }
      step();
    }
  };
})();
