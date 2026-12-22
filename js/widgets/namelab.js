/* =========================================================
   폴더 이름 지어 보기 (카드 type 'namelab')
   card.rounds = [{ say:'무슨 앱인지', start:'처음 적혀 있는 나쁜 이름', ok:'통과했을 때 한마디' }]
   글자를 칠 때마다 다섯 가지를 바로 검사하고, 터미널이 이름을 몇 마디로 듣는지 보여 준다.
   npm 이 한글 이름을 거절하는 문구는 실제로 확인한 것(npm error Invalid name). 나머지 설명은 쉬운 말로 풀어 쓴 것
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc;
  var RULES = [
    { l: '띄어쓰기 없음', bad: function (v) { return /\s/.test(v); }, why: '터미널은 **띄어쓰기마다 말을 끊어 들어.** 빈칸 대신 `-` 를 넣어.' },
    { l: '영어와 숫자', bad: function (v) { return /[^\x00-\x7F]/.test(v); }, why: '한글 폴더에서 `npm init -y` 를 하면 **Invalid name** 이라며 거절해.' },
    { l: '소문자만', bad: function (v) { return /[A-Z]/.test(v); }, why: '윈도우와 맥은 `App` 과 `app` 을 보통 같게 보는데, 배포할 서버는 **다르게** 봐. 전부 소문자면 헷갈릴 일이 없어.' },
    { l: '기호는 - 만', bad: function (v) { return /[^\w\s-]|_/.test(v.replace(/[^\x00-\x7F]/g, '')) || /^-|-$|--/.test(v); }, why: '`? * : /` 같은 기호는 윈도우 폴더 이름에 **아예 못 써.** `( ) ! &` 는 터미널에서 다른 뜻이 있어. `_` 는 되긴 하지만 `-` 하나로 통일하면 안 헷갈려. 단어 **사이에 하나만!**' },
    { l: '뭔지 알 수 있음', bad: function (v) { var w = v.toLowerCase().replace(/[^a-z가-힣]/g, ''); return w.length < 3 || /^(test|new|app|my|myapp|newapp|asdf|qwer|qwerty|aaa+|abc|folder|newfolder|project|myproject|final|finalfinal|untitled|temp|최종|진짜최종|새폴더|새앱|앱|프로젝트)+$/.test(w); }, why: '석 달 뒤의 내가 봐도 **무슨 앱인지** 알아야 해. `final2` 같은 이름은 금방 잊어버려.' }
  ];

  CC.cards.namelab = function (card, ctx) {
    var i = 0, passed = false;
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="nl"><div class="vs-count"></div><div class="nl-say"></div><label class="nl-in"><span aria-hidden="true">📁</span><input type="text" aria-label="폴더 이름" maxlength="40" autocomplete="off" autocapitalize="off" spellcheck="false"></label>' +
      '<div class="nl-hear"></div><ul class="nl-rules"></ul><div class="nl-why" aria-live="polite"></div><button type="button" class="btn primary nl-go">이 이름으로 만들기</button></div></div>');
    var q = function (s) { return el.querySelector(s); }, inp = q('input');

    function check() {
      var v = inp.value, bad = v.trim() ? RULES.filter(function (r) { return r.bad(v); }) : RULES;
      q('.nl-rules').innerHTML = RULES.map(function (r) { var b = bad.indexOf(r) >= 0; return '<li class="' + (b ? 'no' : 'ok') + '">' + (b ? '✕ ' : '✓ ') + r.l + '</li>'; }).join('');
      var w = v.trim().split(/\s+/).filter(Boolean);
      q('.nl-hear').innerHTML = w.length ? '<small>터미널이 듣는 말</small><code>cd</code> ' + w.map(function (x) { return '<code class="' + (w.length > 1 ? 'no' : 'ok') + '">' + esc(x) + '</code>'; }).join(' ') + (w.length > 1 ? '<em>폴더가 ' + w.length + '개?</em>' : '') : '<small>이름을 적어 봐</small>';
      q('.nl-why').innerHTML = !v.trim() ? '' : bad.length ? '<p>' + CC.mdInline(bad[0].why) + '</p>' : '<p class="ok">다섯 개 다 통과!</p>';
      q('.nl-go').disabled = bad.length > 0;
      return !bad.length;
    }
    function load() {
      var r = card.rounds[i]; passed = false;
      q('.vs-count').textContent = '폴더 ' + (i + 1) + ' / ' + card.rounds.length;
      q('.nl-say').innerHTML = CC.mdInline(r.say);
      inp.value = r.start || ''; inp.readOnly = false;
      q('.nl-go').textContent = '이 이름으로 만들기'; check();
    }
    function go() {
      if (passed) {
        i++; if (i < card.rounds.length) { load(); inp.focus(); }
        return;
      }
      if (!check()) return;
      passed = true; inp.readOnly = true; CC.confetti(q('.nl-in'));
      var last = i === card.rounds.length - 1;
      q('.nl-why').innerHTML = '<p class="ok">' + CC.mdInline('`' + inp.value.trim() + '` 폴더 완성! ' + (card.rounds[i].ok || '')) + '</p>' + (last ? '<p>' + CC.mdInline(card.done || '') + '</p>' : '');
      if (last) { q('.nl-go').hidden = true; ctx.done({ xp: 20 }); } else q('.nl-go').textContent = '다음 폴더';
    }
    inp.addEventListener('input', check);
    inp.addEventListener('keydown', function (e) { if (e.key === 'Enter' && !e.isComposing) { e.preventDefault(); go(); } });
    q('.nl-go').addEventListener('click', go);
    load();
    return el;
  };
})();
