import React, { useEffect, useRef, useState } from "react";
import { Heart, ArrowRight } from "lucide-react";
import "./opening.css";

export default function OpeningCurtain({
  recipient,
  groom,
  bride,
  reducedMotion,
  onOpen,
  onComplete,
}) {
  const [opening, setOpening] = useState(false);
  const openButton = useRef(null);
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.scrollTo({ top: 0, behavior: "instant" });
    openButton.current?.focus({ preventScroll: true });
    const key = (e) => {
      if (e.key === "Escape") {
        void onOpen();
        onComplete();
      }
      if (e.key === "Tab") {
        e.preventDefault();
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
    const finish = setTimeout(onComplete, reducedMotion ? 250 : 3200);
    return () => clearTimeout(finish);
  }, [opening, onComplete, reducedMotion]);
  return (
    <div
      className={`opening-curtain ${opening ? "is-opening" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="curtain-greeting"
    >
      <div className="curtain-panel curtain-left" aria-hidden="true" />
      <div className="curtain-panel curtain-right" aria-hidden="true" />
      <div className="curtain-seam" aria-hidden="true" />
      <div className="curtain-card">
        <div id="curtain-greeting">
          <span className="curtain-kicker">Trân trọng kính mời</span>
          <strong className="curtain-recipient">{recipient || "Quý khách"}</strong>
        </div>
        <div className="curtain-monogram">
          <Heart size={30} strokeWidth={0.8} />
        </div>
        <h1>
          {groom}
          <em>&</em>
          {bride}
        </h1>
        <div className="curtain-rule" />
        <p>Một đời, bên nhau.</p>
        <button ref={openButton} className="curtain-open" onClick={() => {
          void onOpen();
          setOpening(true);
        }}>
          Mở thiệp <ArrowRight size={16} aria-hidden="true" />
        </button>
        <span
          className="curtain-sparkle curtain-sparkle-one"
          aria-hidden="true"
        >
          ✧
        </span>
        <span
          className="curtain-sparkle curtain-sparkle-two"
          aria-hidden="true"
        >
          ✧
        </span>
      </div>

    </div>
  );
}
