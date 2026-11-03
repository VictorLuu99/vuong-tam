import React, { useEffect, useRef, useState } from "react";
import { Sparkle, Heart, Flower2 } from "lucide-react";
import "./motion.css";

// Effects are local decorations: no data is submitted or persisted.
export function celebrate(target, kind = "love") {
  const rect = target.getBoundingClientRect();
  window.dispatchEvent(
    new CustomEvent("wedding:celebrate", {
      detail: {
        x: rect.left + rect.width / 2,
        y: rect.top + Math.min(rect.height / 2, 100),
        kind,
      },
    }),
  );
}

export function AmbientCelebration({ enabled }) {
  const [pageVisible, setPageVisible] = useState(!document.hidden);
  useEffect(() => {
    const changed = () => setPageVisible(!document.hidden);
    document.addEventListener("visibilitychange", changed);
    return () => document.removeEventListener("visibilitychange", changed);
  }, []);
  return (
    <div
      className={`ambient-celebration ${enabled && pageVisible ? "ambient-running" : "ambient-paused"}`}
      aria-hidden="true"
      hidden={!enabled}
    >
      {Array.from({ length: 36 }, (_, i) => {
        // Most shapes follow the edges; a few tiny lights cross the page.
        const side = i % 2 === 0 ? "left" : "right";
        const inset = 2 + ((i * 5) % 13);
        const Icon = i % 4 === 0 ? Flower2 : i % 3 === 0 ? Heart : Sparkle;
        return (
          <span
            key={i}
            className={`ambient-trail ambient-${side} ${i % 4 === 0 ? "ambient-flower" : i % 3 === 0 ? "ambient-heart" : "ambient-star"}`}
            style={{
              "--edge": `${inset}%`,
              "--duration": `${16 + ((i * 3) % 13)}s`,
              "--delay": `${-((i * 5.7) % 28)}s`,
              "--size": `${i % 4 === 0 ? 26 : i % 3 === 0 ? 22 : 15 + (i % 3) * 4}px`,
              "--sway": `${i % 2 ? -24 : 24}px`,
              "--spin": `${i % 2 ? -85 : 85}deg`,
            }}
          >
            <span>
              <Icon strokeWidth={1.15} />
            </span>
          </span>
        );
      })}
      {Array.from({ length: 8 }, (_, i) => (
        <i
          key={i}
          className="ambient-firefly"
          style={{
            "--x": `${20 + i * 8}%`,
            "--y": `${10 + ((i * 17) % 80)}%`,
            "--delay": `${-i * 0.8}s`,
          }}
        />
      ))}
    </div>
  );
}

export function CelebrationCanvas({ enabled }) {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let particles = [],
      frame = 0,
      last = 0,
      lastBurst = -1000;
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.round(innerWidth * dpr);
      canvas.height = Math.round(innerHeight * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const clear = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      particles = [];
      last = 0;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
    };
    if (!enabled) {
      clear();
      return;
    }
    const draw = (now) => {
      const dt = Math.min((now - (last || now)) / 1000, 0.04);
      last = now;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      particles = particles.filter((p) => p.age < p.life);
      for (const p of particles) {
        p.age += dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        p.vy += 100 * dt;
        p.rotation += p.spin * dt;
        const fade = Math.max(
          0,
          Math.min(1, p.age / 0.12) * (1 - Math.pow(p.age / p.life, 2)),
        );
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.scale(p.size, p.size);
        ctx.globalAlpha = fade;
        ctx.fillStyle = p.color;
        ctx.strokeStyle = p.color;
        ctx.lineWidth = 0.12;
        ctx.beginPath();
        if (p.shape === "heart") {
          ctx.moveTo(0, 0.9);
          ctx.bezierCurveTo(-1.5, -0.05, -1.1, -1.2, -0.45, -0.9);
          ctx.bezierCurveTo(-0.15, -0.85, 0, -0.55, 0, -0.4);
          ctx.bezierCurveTo(0.2, -1.2, 1.4, -1.1, 1.1, -0.2);
          ctx.bezierCurveTo(0.95, 0.25, 0.4, 0.6, 0, 0.9);
        } else if (p.shape === "flower") {
          for (let j = 0; j < 5; j++) {
            const angle = (j * Math.PI * 2) / 5;
            ctx.moveTo(Math.cos(angle) * 0.45, Math.sin(angle) * 0.45);
            ctx.ellipse(
              Math.cos(angle) * 0.5,
              Math.sin(angle) * 0.5,
              0.45,
              0.24,
              angle,
              0,
              Math.PI * 2,
            );
          }
        } else {
          for (let j = 0; j < 8; j++) {
            const angle = (j * Math.PI) / 4,
              r = j % 2 ? 0.24 : 1;
            j
              ? ctx.lineTo(Math.cos(angle) * r, Math.sin(angle) * r)
              : ctx.moveTo(r, 0);
          }
          ctx.closePath();
        }
        ctx.fill();
        ctx.restore();
      }
      if (particles.length) frame = requestAnimationFrame(draw);
      else {
        frame = 0;
        last = 0;
        ctx.clearRect(0, 0, innerWidth, innerHeight);
      }
    };
    const burst = (event) => {
      if (document.hidden || performance.now() - lastBurst < 350) return;
      lastBurst = performance.now();
      const { x, y, kind } = event.detail;
      const count = innerWidth < 700 ? 32 : 52;
      for (let i = 0; i < count; i++) {
        const angle = (Math.PI * 2 * i) / count,
          speed = 75 + Math.random() * 170;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed - 100,
          age: 0,
          life: 1.6 + Math.random() * 1.4,
          size: 3 + Math.random() * 5,
          rotation: Math.random() * 6,
          spin: (Math.random() - 0.5) * 3,
          color: ["#f8fff9", "#d8e9d1", "#abc9a9", "#71936e"][i % 4],
          shape:
            kind === "flowers"
              ? i % 3
                ? "flower"
                : "star"
              : i % 3
                ? "heart"
                : "star",
        });
      }
      particles = particles.slice(-104);
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const visibility = () => {
      if (document.hidden) clear();
    };
    window.addEventListener("wedding:celebrate", burst);
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", visibility);
    return () => {
      clear();
      window.removeEventListener("wedding:celebrate", burst);
      window.removeEventListener("resize", resize);
      document.removeEventListener("visibilitychange", visibility);
    };
  }, [enabled]);
  return (
    <canvas ref={canvasRef} className="celebration-canvas" aria-hidden="true" />
  );
}
