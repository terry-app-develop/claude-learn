/* =========================================================
   마크다운 실습장 (카드 type:'mdlab')
   왼쪽에 쓰면 오른쪽에 "GitHub에서 보이는 모습"이 바로 나온다.
   { type:'mdlab', title, body, file:'README.md', start:'처음 글',
     missions:[{ say:'할 일', test:function(text){ return true/false }, hint:'막히면' }], done }
   ========================================================= */
(function () {
  var CC = window.CC;

  /* 자주 쓰는 문법만 지원하는 작은 변환기 (안전: 먼저 전부 이스케이프) */
  function inl(s) {
    return s
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>')
      .replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, '<span class="mdl-link" title="$2">$1</span>')
      .replace(/(^|\s)(@[\w./-]+)/g, '$1<span class="mdl-at" title="CLAUDE.md 안에서는 이 파일을 불러와(import)">$2</span>');
  }
  CC.mdPreview = function (src) {
    var lines = CC.esc(src).replace(/\r/g, '').split('\n'), out = [], i = 0;
    while (i < lines.length) {
      var l = lines[i], m;
      if (/^```/.test(l)) {
        var buf = []; i++;
        while (i < lines.length && !/^```/.test(lines[i])) buf.push(lines[i++]);
        i++; out.push('<pre class="mdl-pre"><code>' + buf.join('\n') + '</code></pre>'); continue;
      }
      if ((m = l.match(/^(#{1,4})\s+(.*)$/))) { out.push('<h' + (m[1].length + 1) + ' class="mdl-h' + m[1].length + '">' + inl(m[2]) + '</h' + (m[1].length + 1) + '>'); i++; continue; }
      if (/^\s*(-{3,}|\*{3,})\s*$/.test(l)) { out.push('<hr>'); i++; continue; }
      if (/^&gt;\s?/.test(l)) {
        var q = [];
        while (i < lines.length && /^&gt;\s?/.test(lines[i])) q.push(inl(lines[i++].replace(/^&gt;\s?/, '')));
        out.push('<blockquote>' + q.join('<br>') + '</blockquote>'); continue;
      }
      if (/^\s*[-*]\s+/.test(l)) {
        var it = [];
        while (i < lines.length && /^\s*[-*]\s+/.test(lines[i])) {
          var t = lines[i++].replace(/^\s*[-*]\s+/, ''), cb = t.match(/^\[( |x|X)\]\s*(.*)$/);
          it.push(cb ? '<li class="task"><span class="cbx' + (cb[1] === ' ' ? '' : ' on') + '">' + (cb[1] === ' ' ? '' : '✓') + '</span>' + inl(cb[2]) + '</li>' : '<li>' + inl(t) + '</li>');
        }
        out.push('<ul>' + it.join('') + '</ul>'); continue;
      }
      if (/^\s*\d+\.\s+/.test(l)) {
        var ol = [];
        while (i < lines.length && /^\s*\d+\.\s+/.test(lines[i])) ol.push('<li>' + inl(lines[i++].replace(/^\s*\d+\.\s+/, '')) + '</li>');
        out.push('<ol>' + ol.join('') + '</ol>'); continue;
      }
      if (/^\|.*\|\s*$/.test(l) && i + 1 < lines.length && /^\|[\s:|-]+\|\s*$/.test(lines[i + 1])) {
        var cells = function (r) { return r.trim().replace(/^\||\|$/g, '').split('|').map(function (c) { return inl(c.trim()); }); };
        var th = cells(l), rows = []; i += 2;
        while (i < lines.length && /^\|.*\|\s*$/.test(lines[i])) rows.push(cells(lines[i++]));
        out.push('<table><tr>' + th.map(function (c) { return '<th>' + c + '</th>'; }).join('') + '</tr>' + rows.map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + c + '</td>'; }).join('') + '</tr>'; }).join('') + '</table>');
        continue;
      }
      if (!l.trim()) { i++; continue; }
      var p = [];
      while (i < lines.length && lines[i].trim() && !/^(#{1,4}\s|```|&gt;|\s*[-*]\s+|\s*\d+\.\s+|\|)/.test(lines[i])) p.push(inl(lines[i++]));
      if (!p.length) p.push(inl(lines[i++]));
      out.push('<p>' + p.join('<br>') + '</p>');
    }
    return out.join('') || '<p class="muted small">(아직 비어 있어. 왼쪽에 써 봐!)</p>';
  };

  CC.cards.mdlab = function (card, ctx) {
    var el = CC.el('<div>' +
      (card.kicker ? '<div class="kicker">' + CC.esc(card.kicker) + '</div>' : '') +
      '<h2>' + CC.mdInline(card.title) + '</h2>' + (card.body ? '<div class="body">' + CC.md(card.body) + '</div>' : '') +
      '<div class="mdlab"><div class="mdl-pane"><div class="mdl-head"><span>✏️ ' + CC.esc(card.file || 'README.md') + ' (원본 글자)</span><button type="button" class="btn sm ghost mdl-reset">↺ 처음 글로</button></div>' +
      '<textarea class="mdl-src" spellcheck="false" aria-label="마크다운 입력"></textarea></div>' +
      '<div class="mdl-pane"><div class="mdl-head"><span>👀 GitHub에서 보이는 모습</span></div><div class="mdl-out"></div></div></div>' +
      '<div class="mdl-missions"></div><div class="mdl-done"></div></div>');
    var ta = el.querySelector('.mdl-src'), outEl = el.querySelector('.mdl-out'), mEl = el.querySelector('.mdl-missions');
    var passed = {}, finished = false;
    ta.value = card.start || '';
    mEl.innerHTML = '<div class="mhead">🎯 미션</div>' + card.missions.map(function (m, i) {
      return '<div class="mdl-m" data-i="' + i + '"><span class="mk">⬜</span><div><div>' + CC.mdInline(m.say) + '</div>' +
        (m.hint ? '<details class="small muted"><summary>힌트</summary>' + CC.md(m.hint) + '</details>' : '') + '</div></div>';
    }).join('');
    function update() {
      outEl.innerHTML = CC.mdPreview(ta.value);
      card.missions.forEach(function (m, i) {
        var ok = false;
        try { ok = !!m.test(ta.value); } catch (e) { ok = false; }
        var row = mEl.querySelector('[data-i="' + i + '"]');
        if (ok && !passed[i]) { passed[i] = true; row.classList.add('ok'); row.querySelector('.mk').textContent = '✅'; }
      });
      if (!finished && Object.keys(passed).length === card.missions.length) {
        finished = true;
        el.querySelector('.mdl-done').innerHTML = '<div class="feedback good"><div class="ftitle">🎉 미션 완료!</div>' + CC.md(card.done || '잘했어!') + '</div>';
        CC.confetti(outEl);
        ctx.done({ xp: 20 });
      }
    }
    ta.addEventListener('input', update);
    ta.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') { e.preventDefault(); var s = ta.selectionStart; ta.value = ta.value.slice(0, s) + '  ' + ta.value.slice(ta.selectionEnd); ta.selectionStart = ta.selectionEnd = s + 2; update(); }
    });
    el.querySelector('.mdl-reset').addEventListener('click', function () { ta.value = card.start || ''; update(); });
    update();
    return el;
  };
})();
