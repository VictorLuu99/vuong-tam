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

const greetings = [
  ["smile", "Mừng bạn đến chung vui!"],
  ["tears", "Đến đoạn trao nhẫn là mèo rưng rưng…"],
  ["eat", "Cho mèo xin một miếng bánh cưới nhé!"],
  ["smile", "Chụp với cô dâu một tấm nha!"],
  ["sit", "Suỵt… chú rể sắp nói lời thề!"],
];

export function RoamingCat() {
  const path = useRef(null);
  const [pose, setPose] = useState("sit");
  const [speech, setSpeech] = useState("");
  const [leftward, setLeftward] = useState(false);

  useLayoutEffect(() => {
    const area = path.current;
    let x = 10, y = 90;
    let stops = 0;
    let animation;

    // Percentage transforms keep the route inside the visible area after a resize.
    gsap.set(area, { xPercent: x, yPercent: y });
    function wander() {
      const nextX = x < 50 ? gsap.utils.random(55, 100) : gsap.utils.random(0, 45);
      const nextY = (y + gsap.utils.random(20, 80)) % 100;
      const distance = Math.hypot(
        (nextX - x) * area.offsetWidth / 100,
        (nextY - y) * area.offsetHeight / 100,
      );
      setLeftward(nextX < x);
      setPose("run");
      setSpeech("");
      x = nextX;
      y = nextY;
      animation = gsap.to(area, {
        xPercent: x,
        yPercent: y,
        duration: gsap.utils.clamp(1.6, 6, distance / 185),
        ease: "sine.inOut",
        onComplete: rest,
      });
    }
    function rest() {
      const speaks = stops % 2 === 0;
      const [mood, line] = greetings[Math.floor(stops / 2) % greetings.length];
      setPose(speaks ? mood : "sit");
      setSpeech(speaks ? line : "");
      stops += 1;
      animation = gsap.delayedCall(speaks ? 3.4 : gsap.utils.random(1.5, 3), wander);
    }
    function onVisibility() {
      animation.paused(document.hidden);
    }
    animation = gsap.delayedCall(0.45, wander);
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
