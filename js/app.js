/* =========================================================
   앱 시작점: 주소(#/...)에 따라 화면 고르기 · 상단 진도 · 테마
   file:// 로 더블클릭해서 열어도 동작하도록 해시(#) 주소만 사용
   ========================================================= */
(function () {
  var CC = window.CC;
  var app = document.getElementById('app');

  var ROUTES = {
    '': 'home', map: 'home', lesson: 'lesson', project: 'project', research: 'research', glossary: 'glossary', credits: 'credits'
  };

  CC.render = function () {
    var parts = location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
    var page = ROUTES[parts[0] || ''] || 'home';
    var params = parts.slice(1);
    app.innerHTML = '';
    try { CC.pages[page](app, params); }
    catch (e) {
      console.error(e);
      app.innerHTML = '<div class="card"><h2>앗, 화면을 그리다 문제가 생겼어</h2><pre class="small">' + CC.esc(e.message) + '</pre><a class="btn" href="#/">홈으로</a></div>';
    }
    document.querySelectorAll('[data-nav]').forEach(function (a) { a.classList.toggle('active', a.getAttribute('data-nav') === page); });
    updateProgress();
    scrollTo(0, 0);
  };

  function updateProgress() {
    var p = CC.progressPct();
    document.getElementById('overall-bar').style.width = Math.max(p.pct, p.done ? 3 : 0) + '%';
    document.getElementById('overall-pct').textContent = p.pct + '%';
    document.getElementById('xp').textContent = CC.store.get().xp + ' XP';
  }
  document.addEventListener('cc:progress', updateProgress);

  // 다크/라이트 모드
  var themeBtn = document.getElementById('theme-btn');
  function applyTheme(t) {
    document.documentElement.dataset.theme = t;
    themeBtn.innerHTML = t === 'dark'
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="12" cy="12" r="4.2"/><path d="M12 2.5v2.2M12 19.3v2.2M2.5 12h2.2M19.3 12h2.2M5.3 5.3l1.6 1.6M17.1 17.1l1.6 1.6M5.3 18.7l1.6-1.6M17.1 6.9l1.6-1.6"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/></svg>';
  }
  applyTheme(document.documentElement.dataset.theme || 'light');
  themeBtn.addEventListener('click', function () {
    var t = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    applyTheme(t); CC.store.set('theme', t);
  });

  addEventListener('hashchange', CC.render);
  CC.render();
})();
