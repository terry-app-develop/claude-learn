/* =========================================================
   움직이는 비유 장면 (카드 type: 'scene')
   일상 사물(이모지 배우)이 무대 위에서 움직이고, 아래에 자막이 나온다.
   ▶ 재생하면 장면이 하나씩 자동으로 넘어가고, 다 보면 "비유 ↔ 실제" 정리표가 나온다.

   카드 모양:
   { type:'scene', kicker, title, body,
     ratio: 50,                     // 무대 높이 = 가로의 몇 % (기본 52)
     actors: { id: { e:'🧑', x:10, y:60, label:'나', size:1, o:1, s:1,
                     chip:true(글자 쪽지) | box:true(구역 상자, w·h 필요) } },
     frames: [ { cap:'자막', t:밀리초(선택), set:{ id:{ x, y, o, s, e, label, say:'말풍선', a:'bounce|shake|pop|pulse|spin|hop' } } } ],
     mapTitle, map:[ ['비유', '실제'], ... ], done:'마지막 한마디' }
   x·y·o·s·e·label 은 다음 장면에도 이어지고, say·a 는 그 장면에서만.
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var KEEP = ['x', 'y', 'o', 's', 'e', 'label', 'w', 'h'];

  CC.cards.scene = function (card, ctx) {
    var ids = Object.keys(card.actors);
    var frames = card.frames, last = frames.length - 1;
    var el = CC.el('<div>' +
      (card.kicker ? '<div class="kicker">' + CC.esc(card.kicker) + '</div>' : '') +
      (card.title ? '<h2>' + CC.mdInline(card.title) + '</h2>' : '') +
      (card.body ? '<div class="body">' + CC.md(card.body) + '</div>' : '') +
      '<div class="scene">' +
      '<div class="stage" style="padding-top:' + (card.ratio || 52) + '%"><div class="stage-in"></div>' +
      '<button type="button" class="poster"><span class="pbtn">▶</span><span class="ptxt">눌러서 재생 · 약 ' + Math.round(frames.reduce(function (a, f) { return a + dur(f); }, 0) / 1000) + '초</span></button></div>' +
      '<div class="scap"><span class="snum"></span><span class="stxt"></span></div>' +
      '<div class="sctl"><button type="button" class="btn sm primary splay">▶ 재생</button>' +
      '<button type="button" class="btn sm snext">다음 장면 ⏭</button>' +
      '<div class="sdots">' + frames.map(function (f, i) { return '<button type="button" class="sdot" data-i="' + i + '" aria-label="장면 ' + (i + 1) + '"></button>'; }).join('') + '</div>' +
      '<button type="button" class="btn sm ghost sredo" title="처음부터">↺</button></div>' +
      '<div class="smap"></div></div></div>');

    var stage = el.querySelector('.stage-in'), poster = el.querySelector('.poster');
    var playBtn = el.querySelector('.splay'), capNum = el.querySelector('.snum'), capTxt = el.querySelector('.stxt');
    var nodes = {};

    ids.forEach(function (id) {
      var a = card.actors[id];
      var kind = a.box ? 'box' : a.chip ? 'chip' : 'emo';
      var n = CC.el('<div class="actor ' + kind + '" data-id="' + id + '">' +
        (a.box ? '<span class="blabel"></span>' : '<span class="ae"></span><span class="alabel"></span>') +
        '<span class="bubble"></span></div>');
      if (a.size) n.style.setProperty('--sz', a.size);
      nodes[id] = n;
      stage.appendChild(n);
    });
    // 상자(구역)는 맨 뒤로 — 먼저 적은 상자(큰 구역)가 가장 뒤
    ids.slice().reverse().forEach(function (id) { if (card.actors[id].box) stage.insertBefore(nodes[id], stage.firstChild); });

    function dur(f) { return f.t || Math.max(2800, Math.min(7000, CC.esc(f.cap || '').replace(/[*`]/g, '').length * 80)); }

    function stateAt(i) {
      var st = {};
      ids.forEach(function (id) { var a = card.actors[id], o = {}; KEEP.forEach(function (k) { if (a[k] != null) o[k] = a[k]; }); st[id] = o; });
      for (var k = 0; k <= i; k++) {
        var set = frames[k].set || {};
        Object.keys(set).forEach(function (id) {
          if (!st[id]) return;
          KEEP.forEach(function (p) { if (set[id][p] != null) st[id][p] = set[id][p]; });
        });
      }
      return st;
    }

    function apply(i) {
      var st = stateAt(i), now = (frames[i] && frames[i].set) || {};
      ids.forEach(function (id) {
        var a = card.actors[id], s = st[id], n = nodes[id];
        n.style.left = (s.x == null ? 50 : s.x) + '%';
        n.style.top = (s.y == null ? 50 : s.y) + '%';
        if (a.box) { n.style.width = (s.w || 30) + '%'; n.style.height = (s.h || 30) + '%'; n.querySelector('.blabel').textContent = s.e || ''; }
        else {
          n.querySelector('.ae').textContent = s.e || '';
          var lb = n.querySelector('.alabel'); lb.textContent = s.label || ''; lb.style.display = s.label ? '' : 'none';
        }
        n.style.opacity = s.o == null ? 1 : s.o;
        n.style.setProperty('--s', s.s == null ? 1 : s.s);
        var say = now[id] && now[id].say, b = n.querySelector('.bubble');
        b.textContent = say || '';
        b.className = 'bubble' + (say ? ' on' : '') + ((s.x || 50) > 66 ? ' r' : (s.x || 50) < 30 ? ' l' : '');
        var tgt = a.box ? n : n.querySelector('.ae');
        tgt.classList.remove('a-bounce', 'a-shake', 'a-pop', 'a-pulse', 'a-spin', 'a-hop');
        if (now[id] && now[id].a) { void tgt.offsetWidth; tgt.classList.add('a-' + now[id].a); }
      });
    }

    var cur = -1, playing = false, timer = null, finished = false;
    function show(i) {
      cur = i;
      apply(i);
      capNum.textContent = (i + 1) + ' / ' + frames.length;
      capTxt.innerHTML = CC.mdInline(frames[i].cap || '');
      capTxt.classList.remove('in'); void capTxt.offsetWidth; capTxt.classList.add('in');
      el.querySelectorAll('.sdot').forEach(function (d, k) { d.classList.toggle('on', k === i); d.classList.toggle('seen', k < i); });
      if (i === last) end();
    }
    function tick() {
      clearTimeout(timer);
      if (!playing) return;
      if (cur >= last) { stop(); return; }
      show(cur + 1);
      if (cur < last) timer = setTimeout(tick, dur(frames[cur]));
      else stop();
    }
    function play() {
      poster.classList.add('gone');
      if (cur >= last) cur = -1;
      playing = true; playBtn.textContent = '⏸ 일시정지';
      tick();
    }
    function stop() { playing = false; clearTimeout(timer); playBtn.textContent = cur >= last ? '↻ 다시 보기' : '▶ 계속'; }
    function end() {
      if (finished) return;
      finished = true;
      if (card.map) {
        el.querySelector('.smap').innerHTML = '<div class="smap-h">🧠 ' + CC.esc(card.mapTitle || '머리에 넣기: 비유 ↔ 실제') + '</div>' +
          card.map.map(function (r, k) {
            return '<div class="srow" style="animation-delay:' + (k * 0.18) + 's"><span class="sl">' + CC.mdInline(r[0]) + '</span><span class="sar">→</span><span class="sr">' + CC.mdInline(r[1]) + '</span></div>';
          }).join('') +
          (card.done ? '<div class="feedback good" style="margin-top:12px">' + CC.md(card.done) + '</div>' : '');
      }
      ctx.done();
    }

    poster.addEventListener('click', play);
    playBtn.addEventListener('click', function () { playing ? stop() : play(); });
    el.querySelector('.snext').addEventListener('click', function () { poster.classList.add('gone'); stop(); if (cur < last) show(cur + 1); stop(); });
    el.querySelector('.sredo').addEventListener('click', function () { poster.classList.add('gone'); stop(); cur = -1; play(); });
    el.querySelectorAll('.sdot').forEach(function (d) {
      d.addEventListener('click', function () { poster.classList.add('gone'); stop(); show(+d.getAttribute('data-i')); stop(); });
    });

    // 첫 화면: 무대만 보여 주고 재생 대기
    apply(0);
    capNum.textContent = '';
    capTxt.innerHTML = '👆 ▶ 를 눌러 짧은 애니메이션을 봐. 다 보면 다음 버튼이 열려.';
    if (ctx.isDone()) { finished = false; end(); }
    return el;
  };
})();
