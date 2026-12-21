/* =========================================================
   공통 도구: 글 변환(md), HTML 조각 만들기, 토스트, 축하 효과, 복사
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};

  var ESC = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
  CC.esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return ESC[c]; }); };

  /* 아주 작은 마크다운: **굵게**, `코드`, [[용어]], 빈 줄 = 문단, "- " = 목록, ``` = 코드블록(복사 버튼) */
  CC.md = function (src) {
    if (!src) return '';
    var parts = String(src).split('```');
    return parts.map(function (p, i) { return i % 2 ? codeBlock(p) : blocks(p); }).join('');
  };
  // 문단 없이 한 줄짜리(버튼·라벨 등)
  CC.mdInline = function (src) { return inline(CC.esc(src || '')); };

  function codeBlock(p) {
    var code = p.replace(/^[\w-]*\n/, '').replace(/\n$/, '');
    return '<div class="code"><pre><code>' + CC.esc(code) + '</code></pre>' +
      '<button type="button" class="copy-btn" data-copy="' + CC.esc(code) + '">복사</button></div>';
  }
  function blocks(text) {
    return text.split(/\n\s*\n/).map(function (b) {
      b = b.replace(/^\n+|\n+$/g, '');
      if (!b.trim()) return '';
      var lines = b.split('\n');
      if (lines.every(function (l) { return /^\s*- /.test(l); })) {
        return '<ul>' + lines.map(function (l) { return '<li>' + inline(CC.esc(l.replace(/^\s*- /, ''))) + '</li>'; }).join('') + '</ul>';
      }
      if (lines.every(function (l) { return /^\s*\d+\. /.test(l); })) {
        return '<ol>' + lines.map(function (l) { return '<li>' + inline(CC.esc(l.replace(/^\s*\d+\. /, ''))) + '</li>'; }).join('') + '</ol>';
      }
      return '<p>' + lines.map(function (l) { return inline(CC.esc(l)); }).join('<br>') + '</p>';
    }).join('');
  }
  function inline(s) {
    var codes = [];
    s = s.replace(/`([^`]+)`/g, function (_, c) { codes.push(c); return '\u0000' + (codes.length - 1) + '\u0000'; });
    s = s.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    s = s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g, function (_, key, label) {
      var g = (window.GLOSSARY || {})[key];
      if (!g) console.warn('[용어 사전에 없음]', key);
      return '<button type="button" class="term" data-term="' + key + '">' + (label || (g ? CC.esc(g.term) : key)) + '</button>';
    });
    s = s.replace(/\u0000(\d+)\u0000/g, function (_, i) { return '<code>' + codes[+i] + '</code>'; });
    return s;
  }

  CC.el = function (html) {
    var t = document.createElement('template');
    t.innerHTML = String(html).trim();
    return t.content.firstElementChild;
  };

  CC.toast = function (msg, kind) {
    var box = document.getElementById('toasts');
    if (!box) return;
    var t = CC.el('<div class="toast ' + (kind || '') + '">' + CC.esc(msg) + '</div>');
    box.appendChild(t);
    setTimeout(function () { t.remove(); }, 2500);
  };

  CC.confetti = function (originEl) {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var r = originEl ? originEl.getBoundingClientRect() : { left: innerWidth / 2, top: innerHeight / 3, width: 0, height: 0 };
    var x = r.left + r.width / 2, y = r.top + r.height / 2;
    var colors = ['#5250d6', '#16935f', '#f2c14e', '#ff7b86', '#4aa3ff', '#a8a6ff'];
    for (var i = 0; i < 28; i++) {
      var c = document.createElement('i');
      c.className = 'confetti';
      c.style.left = x + 'px'; c.style.top = y + 'px';
      c.style.background = colors[i % colors.length];
      c.style.setProperty('--dx', (Math.random() * 360 - 180) + 'px');
      c.style.setProperty('--dy', (Math.random() * 260 + 60) + 'px');
      c.style.setProperty('--rot', (Math.random() * 720 - 360) + 'deg');
      c.style.animationDelay = (Math.random() * 0.12) + 's';
      document.body.appendChild(c);
      setTimeout(function (n) { return function () { n.remove(); }; }(c), 1600);
    }
  };

  CC.copyText = function (text) {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    // file:// 에서는 clipboard API가 막힐 수 있어서 옛날 방식으로 복사
    return new Promise(function (ok, fail) {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy') ? ok() : fail(); } catch (e) { fail(e); }
      ta.remove();
    });
  };

  // 어디서든 .copy-btn 을 누르면 복사
  document.addEventListener('click', function (e) {
    var b = e.target.closest('.copy-btn');
    if (!b) return;
    CC.copyText(b.getAttribute('data-copy')).then(function () {
      b.textContent = '복사됨 ✓'; b.classList.add('done');
      setTimeout(function () { b.textContent = '복사'; b.classList.remove('done'); }, 1500);
    }, function () { CC.toast('복사가 막혔어. 직접 드래그해서 복사해 줘', 'warn'); });
  });
})();
