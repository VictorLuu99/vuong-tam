import { useEffect, useRef } from "react";

export default function useAutoScroll(opening, ready, enabled) {
  const finished = useRef(false);

  useEffect(() => {
    if (!opening || finished.current) return;
    if (!enabled) {
      finished.current = true;
      return;
    }

    const controller = new AbortController();
    const { signal } = controller;
    let frame;
    let last;
    let elapsed = 0;
    let position = window.scrollY;

    function cleanup() {
      controller.abort();
      cancelAnimationFrame(frame);
    }
    function stop() {
      finished.current = true;
      cleanup();
    }
    function tick(now) {
      const dt = Math.min(50, now - (last ?? now));
      last = now;
      elapsed += dt;
      if (elapsed > 1600) {
        const root = document.scrollingElement;
        const end = root.scrollHeight - root.clientHeight;
        const speed = Math.min(54, Math.max(32, root.clientHeight / 19));
        // Keep fractional pixels between frames, even on integer scroll surfaces.
        position += speed * Math.min(1, (elapsed - 1600) / 900) * dt / 1000;
        window.scrollTo({ top: Math.min(position, end), behavior: "instant" });
        if (position >= end) return stop();
      }
      frame = requestAnimationFrame(tick);
    }
    function visibility() {
      cancelAnimationFrame(frame);
      last = undefined;
      if (!document.hidden) frame = requestAnimationFrame(tick);
    }
    for (const type of ["pointerdown", "touchstart", "wheel", "keydown", "click"]) {
      window.addEventListener(type, stop, { capture: true, passive: true, signal });
    }
    // Interactions inside the embedded maps do not bubble into this window.
    window.addEventListener("blur", () => {
      if (document.activeElement instanceof HTMLIFrameElement) stop();
    }, { signal });
    if (!ready) return cleanup;
    document.addEventListener("visibilitychange", visibility, { signal });
    visibility();
    return cleanup;
  }, [opening, ready, enabled]);
}
