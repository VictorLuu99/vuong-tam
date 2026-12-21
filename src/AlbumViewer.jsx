import React, { useEffect, useLayoutEffect, useRef, useState } from "react";

// Keep the cached preview visible until the large image is ready to paint.
function AlbumPhoto({ item, distance }) {
  const [ready, setReady] = useState(false);
  const priority = distance === 0 ? "high" : "low";
  const nearby = distance <= (navigator.connection?.saveData ? 0 : /2g/.test(navigator.connection?.effectiveType) ? 1 : 2);

  useEffect(() => {
    if (!nearby || ready) return;
    let cancelled = false;
    const image = new Image();
    image.fetchPriority = priority;
    image.src = item.src;
    image.decode().then(() => {
      if (!cancelled) setReady(true);
    }).catch(() => {
      // The preview remains usable if the full-size request fails.
    });
    return () => { cancelled = true; };
  }, [item.src, nearby, priority, ready]);

  return (
    <img src={ready ? item.src : item.thumb} alt={item.caption} draggable={false}
      decoding="async" fetchPriority={priority} loading={distance <= 2 ? "eager" : "lazy"} />
  );
}

export default function AlbumViewer({ gallery, initialIndex, motion }) {
  const rail = useRef(null);
  const drag = useRef(null);
  const dragged = useRef(false);
  const swipe = useRef(null);
  const active = useRef(initialIndex);
  const [index, setIndex] = useState(initialIndex);
  const last = gallery.length - 1;

  // Equal-width slots and centered end margins put both endpoints on a snap point.
  const stride = () => (rail.current.scrollWidth - rail.current.clientWidth) / (last || 1);
  function goTo(next, animate) {
    rail.current.scrollTo({
      left: Math.max(0, Math.min(last, next)) * stride(),
      behavior: animate ? "smooth" : "instant",
    });
  }

  useLayoutEffect(() => {
    const center = () => goTo(active.current, false);
    center();
    const observer = new ResizeObserver(center);
    observer.observe(rail.current);
    observer.observe(rail.current.firstElementChild);
    return () => observer.disconnect();
  }, [last]);

  useEffect(() => {
    function navigate(event) {
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      goTo(active.current + (event.key === "ArrowRight" ? 1 : -1), motion);
    }
    document.addEventListener("keydown", navigate);
    return () => document.removeEventListener("keydown", navigate);
  }, [last, motion]);

  function syncIndex() {
    const next = Math.max(0, Math.min(last, Math.round(rail.current.scrollLeft / (stride() || 1))));
    active.current = next;
    setIndex(next);
  }

  // Leave a slow swipe to the native scroller. Extend a fast flick using the
  // final stretch of the gesture, so a pause before release cancels the coast.
  function sampleTouch(event) {
    if (event.touches.length !== 1) {
      swipe.current = null;
      return;
    }
    const point = event.touches[0];
    const sample = { x: point.clientX, y: point.clientY, time: event.timeStamp };
    if (event.type === "touchstart") {
      swipe.current = [sample];
    } else if (swipe.current) {
      swipe.current = [...swipe.current.filter(p => sample.time - p.time < 120), sample];
    }
  }
  function releaseTouch(event) {
    const samples = swipe.current;
    swipe.current = null;
    if (!motion || !samples?.length || event.touches.length) return;
    const first = samples[0];
    const end = event.changedTouches[0];
    const dx = first.x - end.clientX;
    if (Math.abs(dx) < Math.abs(first.y - end.clientY)) return;
    const speed = dx / Math.max(1, event.timeStamp - first.time);
    if (Math.abs(speed) < .5) return;
    const coast = Math.sign(speed) * Math.min(3 * stride(), Math.abs(speed) * 480);
    const next = Math.round((rail.current.scrollLeft + coast) / (stride() || 1));
    requestAnimationFrame(() => { if (rail.current) goTo(next, true); });
  }

  // Touch and trackpads scroll natively. Only a mouse needs grab-to-scroll.
  function startDrag(event) {
    dragged.current = false;
    if (event.pointerType !== "mouse" || event.button !== 0) return;
    const el = event.currentTarget;
    // Capture on the pressed slot so a click still reaches its button.
    const target = event.target.closest(".album-slot") || el;
    target.setPointerCapture(event.pointerId);
    el.dataset.dragging = "true";
    drag.current = { target, x: event.clientX, time: event.timeStamp, speed: 0 };
  }
  function moveDrag(event) {
    const state = drag.current;
    if (!state || !state.target.hasPointerCapture(event.pointerId)) return;
    const distance = state.x - event.clientX;
    if (!dragged.current && Math.abs(distance) < 5) return;
    dragged.current = true;
    event.currentTarget.scrollLeft += distance;
    state.speed = distance / Math.max(1, event.timeStamp - state.time);
    state.x = event.clientX;
    state.time = event.timeStamp;
  }
  function endDrag(event) {
    const state = drag.current;
    if (!state) return;
    const el = event.currentTarget;
    const coast = motion && event.type === "pointerup" && event.timeStamp - state.time < 80
      ? Math.max(-2, Math.min(2, state.speed)) * 180 : 0;
    const next = Math.round((el.scrollLeft + coast) / (stride() || 1));
    drag.current = null;
    delete el.dataset.dragging;
    if (dragged.current) goTo(next, motion);
  }

  return (
    <>
      <div className="album-rail" ref={rail} role="region" aria-label="Ảnh cưới, cuộn ngang để xem"
        tabIndex={-1} onScroll={syncIndex} onPointerDown={startDrag} onPointerMove={moveDrag}
        onPointerUp={endDrag} onLostPointerCapture={endDrag}
        onTouchStart={sampleTouch} onTouchMove={sampleTouch} onTouchEnd={releaseTouch}
        onTouchCancel={() => { swipe.current = null; }}>
        {gallery.map((item, i) => (
          <button type="button" className="album-slot" key={item.id} data-active={i === index}
            aria-current={i === index ? "true" : undefined} tabIndex={i === index ? 0 : -1}
            aria-label={`Ảnh ${i + 1}. ${item.caption}`}
            onClick={event => {
              if (i !== active.current && (!event.detail || !dragged.current)) goTo(i, motion);
            }}>
            <AlbumPhoto item={item} distance={Math.abs(i - index)} />
          </button>
        ))}
      </div>
      <p className="album-position" aria-live="polite" aria-atomic="true">
        {String(index + 1).padStart(2, "0")} / {gallery.length}
      </p>
    </>
  );
}
