// ===== TIMER.JS =====
const Timer = (() => {
  let total = 60, remaining = 60;
  let intervalId = null;
  let onTick = null, onEnd = null;

  function start(duration, tickCb, endCb) {
    total = duration; remaining = duration;
    onTick = tickCb; onEnd = endCb;
    _tick();
    intervalId = setInterval(_tick, 1000);
  }
  function _tick() {
    if (onTick) onTick(remaining, total);
    if (remaining <= 0) { stop(); if (onEnd) onEnd(); return; }
    remaining--;
  }
  function stop() { clearInterval(intervalId); intervalId = null; }
  function reset() { stop(); remaining = total; }
  function isRunning() { return intervalId !== null; }
  function getElapsed() { return total - remaining; }

  return { start, stop, reset, isRunning, getElapsed };
})();
