// ===== STORAGE.JS =====
const Storage = (() => {
  const KEYS = {
    HISTORY: 'typeflow_history',
    HIGH_SCORE: 'typeflow_highscore',
    LEADERBOARD: 'typeflow_leaderboard',
    PREFS: 'typeflow_prefs',
  };

  function get(key) {
    try { return JSON.parse(localStorage.getItem(key)); } catch { return null; }
  }
  function set(key, val) {
    try { localStorage.setItem(key, JSON.stringify(val)); } catch {}
  }

  return {
    getHistory() { return get(KEYS.HISTORY) || []; },
    saveResult(result) {
      const history = this.getHistory();
      history.unshift({ ...result, id: Date.now() });
      if (history.length > 100) history.splice(100);
      set(KEYS.HISTORY, history);
    },
    clearHistory() { set(KEYS.HISTORY, []); },

    getHighScore() { return get(KEYS.HIGH_SCORE) || 0; },
    updateHighScore(wpm) {
      const best = this.getHighScore();
      if (wpm > best) { set(KEYS.HIGH_SCORE, wpm); return true; }
      return false;
    },

    getLeaderboard() { return get(KEYS.LEADERBOARD) || []; },
    addToLeaderboard(result) {
      const board = this.getLeaderboard();
      board.push(result);
      board.sort((a, b) => b.wpm - a.wpm);
      const top = board.slice(0, 10);
      set(KEYS.LEADERBOARD, top);
    },
    clearLeaderboard() { set(KEYS.LEADERBOARD, []); },

    getPrefs() {
      return get(KEYS.PREFS) || { theme: 'dark', difficulty: 'easy', timer: 60 };
    },
    savePrefs(prefs) { set(KEYS.PREFS, { ...this.getPrefs(), ...prefs }); },
  };
})();
