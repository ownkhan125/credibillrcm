/*
  Runs slow preparation work (text splitting, building timelines) when the
  browser is idle after the first screen has loaded, so scrolling only plays
  animations. Returns a function that cancels the work if it has not run yet.
*/
const FALLBACK_DELAY_MS = 200;
const IDLE_TIMEOUT_MS = 1500;

export function whenIdle(callback) {
  let cancelled = false;
  let idleId;
  let timeoutId;

  const run = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) {
      idleId = window.requestIdleCallback(callback, { timeout: IDLE_TIMEOUT_MS });
    } else {
      timeoutId = window.setTimeout(callback, FALLBACK_DELAY_MS);
    }
  };

  // Wait for fonts too, so lines are split with the real font.
  const ready = document.readyState === "complete"
    ? Promise.resolve()
    : new Promise((resolve) => window.addEventListener("load", resolve, { once: true }));
  Promise.all([ready, document.fonts?.ready]).then(run);

  return () => {
    cancelled = true;
    if (idleId && "cancelIdleCallback" in window) window.cancelIdleCallback(idleId);
    if (timeoutId) window.clearTimeout(timeoutId);
  };
}
