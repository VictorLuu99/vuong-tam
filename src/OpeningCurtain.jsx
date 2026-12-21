import React, { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight } from "lucide-react";
import { fmtDay, fmtTime } from "./invitations";
import "./opening.css";

export default function OpeningCurtain({
  recipient,
  names,
  host,
  occasions,
  location,
  reducedMotion,
  opening,
  onOpen,
  onComplete,
}) {
  const cover = useRef(null);
  const openButton = useRef(null);

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });
    cover.current?.focus({ preventScroll: true });
    const key = (event) => {
      if (event.key === "Escape") {
        void onOpen();
        onComplete();
      }
      if (event.key === "Tab") {
        event.preventDefault();
        openButton.current?.focus();
      }
    };
    document.addEventListener("keydown", key);
    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", key);
    };
  }, [onComplete, onOpen]);

  useEffect(() => {
    if (!opening) return;
    if (reducedMotion) {
      onComplete();
      return;
    }
    const fade = gsap.to(cover.current, {
      opacity: 0, duration: 0.65, ease: "power2.inOut", onComplete,
    });
    return () => fade.kill();
  }, [opening, onComplete, reducedMotion]);

  return (
    <div className="wedding-cover" ref={cover} role="dialog" aria-modal="true"
      aria-labelledby="cover-title" aria-describedby="cover-guest" tabIndex={-1}>
      <figure className="cover-portrait">
        <img src="/images/album/prewedding/DOE_8617.webp" fetchPriority="high"
          srcSet="/images/album/prewedding/DOE_8617-sm.webp 453w, /images/album/prewedding/DOE_8617.webp 1280w"
          sizes="(max-width: 720px) and (orientation: portrait) 100vw, max(53vw, 67vh)"
          alt={`${names.join(" và ")} bên ô cửa ngập nắng.`} />
        <div className="cover-photo-frame" aria-hidden="true" />
        <figcaption>Một đời, bên nhau.</figcaption>
      </figure>
      <div className="cover-paper">
        <div className="cover-letter">
          <div className="cover-heading">
            <span className="cover-rings" aria-hidden="true"><i /></span>
            <span>Thiệp mời lễ cưới</span>
          </div>
          <h1 id="cover-title">
            <span>{names[0]}</span>
            <span><small>&amp;</small> <em>{names[1]}</em></span>
          </h1>
          <div className="cover-schedule">
            {occasions.map(event => (
              <time key={event.id} dateTime={event.date}>
                <span>{event.id === "meal" ? "Tiệc cưới" : "Lễ cưới"}</span>
                {fmtDay(event.date)}
                {host && <b>{fmtTime(event.times[host.id])}</b>}
              </time>
            ))}
          </div>
          <p id="cover-guest">
            Trân trọng kính mời
            <strong>{recipient || "Quý khách"}</strong>
          </p>
          <button ref={openButton} className="cover-open" disabled={opening} onClick={onOpen}>
            Mở thiệp <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />
          </button>
        </div>
        <span className="cover-location">{location}</span>
      </div>
    </div>
  );
}
