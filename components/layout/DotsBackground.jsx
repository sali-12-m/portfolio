"use client";

import { useEffect, useRef } from "react";

const DARK_COLORS = [
  "124, 196, 250", // #7CC4FA
  "165, 180, 252", // #A5B4FC
  "224, 163, 216", // #E0A3D8
];

const LIGHT_COLORS = [
  "13, 57, 92",  // #0D395C
  "45, 53, 98",  // #2D3562
  "87, 33, 83",  // #572153
];

function createDots(width, height) {
  const count = Math.max(36, Math.min(95, Math.round((width * height) / 19000)));
  const dots = [];

  for (let i = 0; i < count; i += 1) {
    dots.push({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 14,
      vy: (Math.random() - 0.5) * 14,
      radius: 1.2 + Math.random() * 1.7,
      phase: Math.random() * Math.PI * 2,
      pulseSpeed: 0.9 + Math.random() * 1.4,
      colorIndex: i % 3,
    });
  }

  return dots;
}

export default function DotsBackground() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = reducedMotionQuery.matches;
    let isDark = document.documentElement.classList.contains("dark");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let dots = [];
    let rafId = null;
    let lastTime = performance.now();

    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      dots = createDots(width, height);
    }

    function drawFrame(nowMs) {
      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) / 1000));
      lastTime = nowMs;
      const t = nowMs * 0.001;

      ctx.clearRect(0, 0, width, height);
      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;

      for (let i = 0; i < dots.length; i += 1) {
        const dot = dots[i];

        if (!reduceMotion) {
          dot.x += dot.vx * dt;
          dot.y += dot.vy * dt;

          if (dot.x < -10) dot.x = width + 10;
          if (dot.x > width + 10) dot.x = -10;
          if (dot.y < -10) dot.y = height + 10;
          if (dot.y > height + 10) dot.y = -10;
        }

        let drawX = dot.x;
        let drawY = dot.y;
        let boost = 0;

        if (!reduceMotion && pointer.active) {
          const dx = dot.x - pointer.x;
          const dy = dot.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist > 0 && dist < 130) {
            const factor = (1 - dist / 130);
            boost = factor * 0.35;
            drawX += (dx / dist) * factor * 10;
            drawY += (dy / dist) * factor * 10;
          }
        }

        const pulse = reduceMotion
          ? 0.65
          : 0.35 + 0.65 * (0.5 + 0.5 * Math.sin(t * dot.pulseSpeed + dot.phase));
        const baseAlpha = isDark ? 0.5 : 0.32;
        const alpha = Math.min(0.85, baseAlpha * pulse + boost);
        const rgb = palette[dot.colorIndex];

        ctx.fillStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(drawX, drawY, dot.radius + (boost > 0 ? 0.5 : 0), 0, Math.PI * 2);
        ctx.fill();
      }
    }

    function loop(nowMs) {
      if (document.visibilityState === "visible") {
        drawFrame(nowMs);
      } else {
        lastTime = nowMs;
      }
      if (!reduceMotion) {
        rafId = requestAnimationFrame(loop);
      }
    }

    function handlePointerMove(event) {
      pointer.x = event.clientX;
      pointer.y = event.clientY;
      pointer.active = true;
    }

    function handlePointerLeave() {
      pointer.active = false;
    }

    function handleThemeMutation() {
      isDark = document.documentElement.classList.contains("dark");
      if (reduceMotion) {
        drawFrame(performance.now());
      }
    }

    function handleReducedMotionChange(event) {
      reduceMotion = event.matches;
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      lastTime = performance.now();
      if (reduceMotion) {
        drawFrame(lastTime);
      } else {
        rafId = requestAnimationFrame(loop);
      }
    }

    resize();
    if (reduceMotion) {
      drawFrame(performance.now());
    } else {
      rafId = requestAnimationFrame(loop);
    }

    const themeObserver = new MutationObserver(handleThemeMutation);
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerleave", handlePointerLeave);
    reducedMotionQuery.addEventListener("change", handleReducedMotionChange);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      themeObserver.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerleave", handlePointerLeave);
      reducedMotionQuery.removeEventListener("change", handleReducedMotionChange);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
