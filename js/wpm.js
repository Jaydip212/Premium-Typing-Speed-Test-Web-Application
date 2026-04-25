// ===== WPM.JS =====
const WPM = (() => {
  function calculate(correctChars, elapsedSeconds) {
    if (elapsedSeconds <= 0) return 0;
    return Math.round((correctChars / 5) / (elapsedSeconds / 60));
  }
  function accuracy(correct, total) {
    if (total === 0) return 100;
    return Math.round((correct / total) * 100);
  }
  return { calculate, accuracy };
})();
