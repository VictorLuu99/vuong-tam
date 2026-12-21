import React, { useLayoutEffect, useRef, useState } from "react";
import { ArrowDown } from "lucide-react";
import { gsap } from "gsap";
import "./cat-guide.css";

export function WeddingCat({ pose = "sit" }) {
  return <span aria-hidden="true" className={`wedding-cat cat-${pose}`} />;
}

export function CatGuide({ href, children, hero = false }) {
  return (
    <a href={href} className={`cat-guide ${hero ? "cat-guide-hero" : ""}`}>
      {children} <ArrowDown size={15} aria-hidden="true" />
    </a>
  );
}

const restingActivities = [
  ["smile", "Mừng bạn đến chung vui!"],
  ["scratch-head"],
  ["eat"],
  ["tears", "Đến đoạn trao nhẫn là mèo rưng rưng…"],
  ["eat", "Cho mèo xin một miếng bánh cưới nhé!"],
  ["scratch-ear"],
  ["smile"],
  ["smile", "Chụp với cô dâu một tấm nha!"],
  ["scratch-head"],
  ["scratch-ear"],
  ["sit", "Suỵt… chú rể sắp nói lời thề!"],
];

export function RoamingCat() {
  const path = useRef(null);
  const [pose, setPose] = useState("sit");
  const [speech, setSpeech] = useState("");
  const [leftward, setLeftward] = useState(false);

  useLayoutEffect(() => {
    const area = path.current;
    let x = 10;
    let direction = 1;
    let stops = 0;
    let animation;

    // Percentage transforms keep the route inside the visible area after a resize.
    gsap.set(area, { xPercent: x });
    function wander() {
      const width = Math.max(1, area.offsetWidth);
      const stride = Math.min(gsap.utils.random(68, 180), width * 0.55) / width * 100;
      if (x + direction * stride > 100 || x + direction * stride < 0) direction *= -1;
      const nextX = gsap.utils.clamp(0, 100, x + direction * stride);
      const distance = Math.abs(nextX - x) * width / 100;
      setLeftward(direction < 0);
      setPose("walk");
      setSpeech("");
      x = nextX;
      animation = gsap.to(area, {
        xPercent: x,
        duration: Math.max(1.4, distance / 48),
        ease: "sine.inOut",
        onComplete: rest,
      });
    }
    function rest() {
      const [mood, line = ""] = restingActivities[stops % restingActivities.length];
      setPose(mood);
      setSpeech(line);
      stops += 1;
      animation = gsap.delayedCall(gsap.utils.random(3.5, 5), () => {
        setPose("sit");
        setSpeech("");
        animation = gsap.delayedCall(gsap.utils.random(4, 8), wander);
      });
    }
    function onVisibility() {
      animation.paused(document.hidden);
    }
    rest();
    onVisibility();
    document.addEventListener("visibilitychange", onVisibility);
    return () => {
      animation.kill();
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div className="roaming-cat-area" aria-hidden="true">
      <div className="roaming-cat-path" ref={path}>
        <div className={`roaming-cat ${leftward ? "faces-left" : ""}`}>
          {speech && <span className="cat-speech">{speech}</span>}
          <WeddingCat pose={pose} />
        </div>
      </div>
    </div>
  );
}
