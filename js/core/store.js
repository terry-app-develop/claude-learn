/* =========================================================
   진도 저장소 — 브라우저의 localStorage 에 저장 (인터넷 필요 없음)
   ========================================================= */
(function () {
  var CC = window.CC = window.CC || {};
  var KEY = 'cc101.v1';

  function blank() {
    return { xp: 0, cards: {}, lessons: {}, badges: [], missions: {}, last: null, theme: null, termOs: 'win' };
  }
  var state = blank();
  try {
    var saved = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (saved) for (var k in saved) state[k] = saved[k];
  } catch (e) { /* 저장소를 못 쓰는 환경이면 메모리에만 저장 */ }

  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { }
    document.dispatchEvent(new CustomEvent('cc:progress'));
  }

  CC.store = {
    get: function () { return state; },
    isCardDone: function (lessonId, idx) { return (state.cards[lessonId] || []).indexOf(idx) >= 0; },
    markCard: function (lessonId, idx, xp) {
      var list = state.cards[lessonId] = state.cards[lessonId] || [];
      if (list.indexOf(idx) >= 0) return false;
      list.push(idx);
      state.xp += (xp == null ? 10 : xp);
      save();
      return true;
    },
    addXp: function (n) { state.xp += n; save(); },
    completeLesson: function (lessonId) {
      if (state.lessons[lessonId]) return false;
      state.lessons[lessonId] = new Date().toISOString();
      save();
      return true;
    },
    isLessonDone: function (id) { return !!state.lessons[id]; },
    addBadge: function (b) {
      if (state.badges.some(function (x) { return x.id === b.id; })) return false;
      state.badges.push({ id: b.id, emoji: b.emoji, name: b.name });
      save();
      return true;
    },
    markMission: function (id) { if (!state.missions[id]) { state.missions[id] = true; save(); } },
    setLast: function (lessonId, idx) { state.last = { lesson: lessonId, idx: idx }; save(); },
    set: function (key, val) { state[key] = val; save(); },
    reset: function () { var t = state.theme; state = blank(); state.theme = t; save(); }
  };
})();
