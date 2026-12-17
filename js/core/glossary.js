/* =========================================================
   용어 툴팁 — 점선 밑줄 단어에 마우스를 올리거나(PC) 탭하면(폰) 설명 팝업
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var pop, current = null, hideTimer = null;

  function html(key) {
    var g = (window.GLOSSARY || {})[key];
    if (!g) return '<h4>' + CC.esc(key) + '</h4><div class="muted small">아직 용어 사전에 없는 단어야.</div>';
    return '<h4>' + CC.esc(g.term) + '</h4>' +
      '<div class="row"><b>①</b><span>' + CC.esc(g.def) + '</span></div>' +
      '<div class="row"><b>②</b><span>💡 ' + CC.esc(g.analogy) + '</span></div>' +
      '<div class="row"><b>③</b><span>예) ' + CC.esc(g.example) + '</span></div>' +
      '<a class="more" href="#/glossary/' + encodeURIComponent(key) + '">용어 사전에서 보기 →</a>';
  }

  function show(el) {
    clearTimeout(hideTimer);
    pop = pop || document.getElementById('term-pop');
    current = el;
    pop.innerHTML = html(el.getAttribute('data-term'));
    pop.hidden = false;
    var r = el.getBoundingClientRect();
    var pw = Math.min(320, innerWidth - 24);
    pop.style.maxWidth = pw + 'px';
    var left = Math.max(12, Math.min(r.left + r.width / 2 - pw / 2, innerWidth - pw - 12));
    pop.style.left = left + 'px';
    var ph = pop.offsetHeight;
    var top = r.bottom + 8;
    if (top + ph > innerHeight - 8) top = Math.max(8, r.top - ph - 8);
    pop.style.top = top + 'px';
  }
  function hide(delay) {
    clearTimeout(hideTimer);
    hideTimer = setTimeout(function () { if (pop) pop.hidden = true; current = null; }, delay || 0);
  }

  var canHover = matchMedia('(hover: hover)').matches;
  document.addEventListener('mouseover', function (e) {
    if (!canHover) return;
    var t = e.target.closest('.term');
    if (t) show(t);
    else if (e.target.closest('#term-pop')) clearTimeout(hideTimer);
  });
  document.addEventListener('mouseout', function (e) {
    if (!canHover) return;
    if (e.target.closest('.term') || e.target.closest('#term-pop')) hide(250);
  });
  document.addEventListener('click', function (e) {
    var t = e.target.closest('.term');
    if (t) { e.preventDefault(); e.stopPropagation(); (current === t && pop && !pop.hidden) ? hide() : show(t); return; }
    if (!e.target.closest('#term-pop')) hide();
  }, true);
  document.addEventListener('focusin', function (e) { var t = e.target.closest && e.target.closest('.term'); if (t) show(t); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') hide(); });
  addEventListener('scroll', function () { hide(); }, { passive: true });
  addEventListener('hashchange', function () { hide(); });
})();
