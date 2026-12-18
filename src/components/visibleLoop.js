// Runs `frame` on every animation frame, but only while `element` is on screen
// and the tab is visible. Returns a cleanup function.
export function startVisibleLoop(element, frame) {
  let frameId = 0;
  let onScreen = true;

  const tick = (time) => {
    frame(time);
    frameId = requestAnimationFrame(tick);
  };

  const update = () => {
    const shouldRun = onScreen && document.visibilityState === "visible";
    if (shouldRun && !frameId) {
      frameId = requestAnimationFrame(tick);
    } else if (!shouldRun && frameId) {
      cancelAnimationFrame(frameId);
      frameId = 0;
    }
  };

  const observer = new IntersectionObserver(([entry]) => {
    onScreen = entry.isIntersecting;
    update();
  });

  observer.observe(element);
  document.addEventListener("visibilitychange", update);
  update();

  return () => {
    observer.disconnect();
    document.removeEventListener("visibilitychange", update);
    cancelAnimationFrame(frameId);
    frameId = 0;
  };
}

export function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}
