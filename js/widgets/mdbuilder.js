/* =========================================================
   칸을 채우면 CLAUDE.md가 완성되는 카드 (type 'mdbuilder')
   card.kinds = [{ id, label, run:'켜는 법', out:'올리면 안 되는 것' }]   앱 종류
   card.rules = [{ id, t:'버튼 글자', md:'파일에 적힐 줄', on?:true }]
   쓴 내용은 이 브라우저에만 저장(localStorage 'cc101.mdb'). 어디로도 보내지 않는다
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var esc = CC.esc, KEY = 'cc101.mdb';
  var VAGUE = /(깔끔|예쁘|이쁘|멋지|멋있|적당|알아서|잘 |잘$|열심히|제대로|좋게|완벽)/;
  var SECRET = /(sk-[\w-]{6,}|ghp_\w{6,}|AKIA\w{8,}|api[_ ]?key\s*[=:]|비밀번호\s*[=:은는]|password\s*[=:])/i;

  CC.cards.mdbuilder = function (card, ctx) {
    var st = { name: '', desc: '', kind: '', run: '', rules: card.rules.filter(function (r) { return r.on; }).map(function (r) { return r.id; }), own: '' };
    try { var old = JSON.parse(localStorage.getItem(KEY) || 'null'); if (old) Object.keys(st).forEach(function (k) { if (typeof old[k] === typeof st[k] && Array.isArray(old[k]) === Array.isArray(st[k])) st[k] = old[k]; }); } catch (e) { /* 저장이 막혀 있으면 그냥 새로 시작 */ }
    var done = false;
    function field(k, l, ph) { return '<label class="mb-f"><span>' + l + '</span><input type="text" data-k="' + k + '" value="' + esc(st[k]).replace(/"/g, '&quot;') + '" placeholder="' + esc(ph) + '" autocomplete="off" spellcheck="false" maxlength="120"></label>'; }
    var el = CC.el('<div>' + (card.kicker ? '<div class="kicker">' + esc(card.kicker) + '</div>' : '') + '<h2>' + CC.mdInline(card.title) + '</h2><div class="body">' + CC.md(card.body) + '</div>' +
      '<div class="mb"><div class="mb-form">' + field('name', '앱 이름', '버디챗') + field('desc', '한 줄 설명', '친구랑 1:1로 대화하는 채팅앱') +
      '<div class="mb-f"><span>앱 종류</span><div class="mb-chips" data-g="kind">' + card.kinds.map(function (k) { return '<button type="button" data-kind="' + k.id + '">' + esc(k.label) + '</button>'; }).join('') + '</div></div>' +
      field('run', '켜는 법', '종류를 고르면 채워져') +
      '<div class="mb-f"><span>일하는 규칙 (두 개 이상)</span><div class="mb-chips" data-g="rules">' + card.rules.map(function (r) { return '<button type="button" data-rule="' + r.id + '">' + esc(r.t) + '</button>'; }).join('') + '</div></div>' +
      field('own', '나만의 규칙 한 줄', '색은 파란색 하나만 쓰기') + '<div class="mb-tip" aria-live="polite"></div></div>' +
      '<div class="mb-out"><div class="mb-bar"><b>CLAUDE.md</b><small></small></div><pre></pre><div class="mb-act"><button type="button" class="btn sm primary" data-c="ask">Claude에게 부탁할 말로 복사</button><button type="button" class="btn sm" data-c="raw">파일 내용만 복사</button></div><p class="mb-msg" aria-live="polite"></p></div></div></div>');
    var q = function (s) { return el.querySelector(s); };
    function kind() { return card.kinds.filter(function (k) { return k.id === st.kind; })[0]; }

    function build() {
      var L = ['# ' + (st.name.trim() || '앱 이름'), '', st.desc.trim() || '(한 줄 설명)'];
      if (st.run.trim()) L.push('', '## 켜는 법', '- ' + st.run.trim());
      var on = card.rules.filter(function (r) { return st.rules.indexOf(r.id) >= 0; }).map(function (r) { return '- ' + r.md; });
      if (st.own.trim()) on.push('- ' + st.own.trim());
      if (on.length) L = L.concat(['', '## 일하는 규칙'], on);
      L.push('', '## 겪어 보고 추가하기', '- (같은 실수를 두 번 하면 여기에 한 줄)');
      return L.join('\n') + '\n';
    }
    function draw() {
      var all = [st.name, st.desc, st.run, st.own].join('\n'), md = build(), n = md.trim().split('\n').length, tip = '', k = kind();
      el.querySelectorAll('[data-kind]').forEach(function (b) { var on = b.getAttribute('data-kind') === st.kind; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      el.querySelectorAll('[data-rule]').forEach(function (b) { var on = st.rules.indexOf(b.getAttribute('data-rule')) >= 0; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
      q('.mb-out pre').textContent = md;
      q('.mb-bar small').textContent = n + '줄 (200줄 아래가 좋아)';
      var secret = SECRET.test(all), miss = [];
      if (!st.name.trim()) miss.push('앱 이름'); if (!st.desc.trim()) miss.push('한 줄 설명'); if (!k) miss.push('앱 종류'); if (st.rules.length + (st.own.trim() ? 1 : 0) < 2) miss.push('규칙 두 개');
      if (secret) tip = '<p class="bad">' + CC.mdInline('**비밀 열쇠나 비밀번호**처럼 보여. CLAUDE.md는 GitHub에도 올라가니까 빼자.') + '</p>';
      else if (st.own.trim() && VAGUE.test(st.own)) tip = '<p class="bad">' + CC.mdInline('"' + st.own.match(VAGUE)[0].trim() + '" 은 사람마다 달라. **눈으로 확인할 수 있는 말**로 바꿔 봐. 예: "버튼은 한 화면에 세 개까지"') + '</p>';
      else if (miss.length) tip = '<p>남은 칸: ' + miss.join(', ') + '</p>';
      else tip = '<p class="ok">완성! 이제 복사해서 진짜로 써도 돼.</p>';
      q('.mb-tip').innerHTML = tip;
      el.querySelectorAll('[data-c]').forEach(function (b) { b.disabled = secret || !!miss.length; });
      try { if (!secret) localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) { /* 저장 못 해도 계속 쓸 수 있다 */ }
      if (!done && !secret && !miss.length) { done = true; if (el.isConnected) CC.confetti(q('.mb-tip')); ctx.done({ xp: 20 }); }
    }
    el.addEventListener('input', function (e) { var k = e.target.getAttribute('data-k'); if (k) { st[k] = e.target.value; draw(); } });
    el.addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var k = b.getAttribute('data-kind'), r = b.getAttribute('data-rule'), c = b.getAttribute('data-c');
      if (k) {   // 켜는 법을 직접 고쳤으면 그대로 둔다
        var before = kind(); if (!st.run.trim() || (before && st.run === before.run)) st.run = '';
        st.kind = k; if (!st.run) { st.run = kind().run; q('[data-k="run"]').value = st.run; }
        draw();
      } else if (r) { var i = st.rules.indexOf(r); if (i >= 0) st.rules.splice(i, 1); else st.rules.push(r); draw(); }
      else if (c) {
        var text = c === 'ask' ? '이 프로젝트 맨 위 폴더에 CLAUDE.md 파일을 만들어 줘. 이미 있으면 덮어쓰지 말고 무엇이 다른지 먼저 보여 줘. 내용은 아래와 같아.\n\n' + build() : build();
        CC.copyText(text).then(function () { q('.mb-msg').textContent = c === 'ask' ? '복사했어. 네 프로젝트를 연 Claude 대화에 붙여 넣어.' : '복사했어. CLAUDE.md 파일에 붙여 넣어.'; },
          function () { q('.mb-msg').textContent = '복사가 막혔어. 위 글을 드래그해서 복사해 줘.'; });
      }
    });
    draw();
    return el;
  };
})();
