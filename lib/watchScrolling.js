/*
  Calls back with true while the page scrolls and false once it has settled,
  read from <html data-scrolling> (set by components/animations/AmbientMotion.jsx,
  which also waits for the smooth-scroll glide to end). One scroll signal for
  every endless animation. Returns a function that stops watching.
  Example: const stop = watchScrolling((scrolling) => (scrolling ? pause() : play()));
*/
export function watchScrolling(callback) {
  const root = document.documentElement;
  let scrolling = root.hasAttribute("data-scrolling");
  callback(scrolling);
  const observer = new MutationObserver(() => {
    const now = root.hasAttribute("data-scrolling");
    if (now === scrolling) return;
    scrolling = now;
    callback(now);
  });
  observer.observe(root, { attributes: true, attributeFilter: ["data-scrolling"] });
  return () => observer.disconnect();
}
