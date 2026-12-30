"use client";

import { useEffect, useRef } from "react";

const GRID_SIZE = 56;

const DARK_COLORS = [
  "124, 196, 250", // Ocean light (#7CC4FA)
  "165, 180, 252", // Indigo light (#A5B4FC)
  "224, 163, 216", // Plum light (#E0A3D8)
];

const LIGHT_COLORS = [
  "13, 57, 92",  // Ocean (#0D395C)
  "45, 53, 98",  // Indigo (#2D3562)
  "87, 33, 83",  // Plum (#572153)
];

function createBeams(width, height) {
  const cols = Math.max(4, Math.floor(width / GRID_SIZE));
  const rows = Math.max(4, Math.floor(height / GRID_SIZE));
  const total = Math.max(12, Math.min(24, Math.round((width + height) / 130)));
  const beams = [];

  for (let i = 0; i < total; i += 1) {
    const horizontal = i % 2 === 0;
    const lane = horizontal
      ? (Math.floor(Math.random() * rows) + 0.5) * GRID_SIZE
      : (Math.floor(Math.random() * cols) + 0.5) * GRID_SIZE;
    const dir = Math.random() > 0.5 ? 1 : -1;
    const length = 75 + Math.random() * 95;
    const span = horizontal ? width : height;

    beams.push({
      horizontal,
      lane,
      pos: Math.random() * (span + length * 2) - length,
      dir,
      speed: 48 + Math.random() * 68,
      length,
      colorIndex: i % 3,
      alpha: 0.45 + Math.random() * 0.35,
    });
  }

  return beams;
}

function createIntersections(width, height) {
  const cols = Math.max(4, Math.floor(width / GRID_SIZE));
  const rows = Math.max(4, Math.floor(height / GRID_SIZE));
  const count = Math.max(8, Math.min(18, Math.round((cols * rows) / 28)));
  const points = [];

  for (let i = 0; i < count; i += 1) {
    points.push({
      x: (Math.floor(Math.random() * cols) + 0.5) * GRID_SIZE,
      y: (Math.floor(Math.random() * rows) + 0.5) * GRID_SIZE,
      phase: Math.random() * Math.PI * 2,
      speed: 1.2 + Math.random() * 1.4,
      colorIndex: i % 3,
    });
  }

  return points;
}

export default function AmbientBackground() {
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
    let beams = [];
    let intersections = [];
    let rafId = null;
    let lastTime = performance.now();

    const pointer = {
      x: width * 0.5,
      y: height * 0.4,
      alpha: 0,
      targetAlpha: 0,
    };

    function resize() {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      beams = createBeams(width, height);
      intersections = createIntersections(width, height);
    }

    function drawFrame(nowMs) {
      const dt = Math.min(0.05, Math.max(0.001, (nowMs - lastTime) / 1000));
      lastTime = nowMs;
      const t = nowMs * 0.001;

      ctx.clearRect(0, 0, width, height);

      const palette = isDark ? DARK_COLORS : LIGHT_COLORS;
      const gridStroke = isDark
        ? "rgba(165, 180, 252, 0.055)"
        : "rgba(45, 53, 98, 0.05)";

      // Fine architectural grid lines
      ctx.strokeStyle = gridStroke;
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = GRID_SIZE * 0.5; x < width; x += GRID_SIZE) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
      }
      for (let y = GRID_SIZE * 0.5; y < height; y += GRID_SIZE) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
      }
      ctx.stroke();

      // Subtle cursor grid spotlight
      if (!reduceMotion) {
        pointer.alpha += (pointer.targetAlpha - pointer.alpha) * 0.08;
      }
      if (pointer.alpha > 0.01) {
        const spot = ctx.createRadialGradient(
          pointer.x,
          pointer.y,
          0,
          pointer.x,
          pointer.y,
          210
        );
        spot.addColorStop(
          0,
          isDark
            ? `rgba(124, 196, 250, ${(0.12 * pointer.alpha).toFixed(3)})`
            : `rgba(45, 53, 98, ${(0.07 * pointer.alpha).toFixed(3)})`
        );
        spot.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = spot;
        ctx.fillRect(pointer.x - 210, pointer.y - 210, 420, 420);
      }

      // Pulsing intersection nodes
      for (let i = 0; i < intersections.length; i += 1) {
        const node = intersections[i];
        const pulse = reduceMotion
          ? 0.55
          : 0.25 + 0.75 * (0.5 + 0.5 * Math.sin(t * node.speed + node.phase));
        const rgb = palette[node.colorIndex];
        const baseAlpha = isDark ? 0.55 : 0.35;

        ctx.fillStyle = `rgba(${rgb}, ${(baseAlpha * pulse).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.6 + pulse * 0.8, 0, Math.PI * 2);
        ctx.fill();
      }

      // Traveling data beams along grid lanes
      const cols = Math.max(4, Math.floor(width / GRID_SIZE));
      const rows = Math.max(4, Math.floor(height / GRID_SIZE));

      for (let i = 0; i < beams.length; i += 1) {
        const b = beams[i];
        const span = b.horizontal ? width : height;

        if (!reduceMotion) {
          b.pos += b.dir * b.speed * dt;
          if (b.dir === 1 && b.pos - b.length > span + 40) {
            b.pos = -40;
            b.lane = b.horizontal
              ? (Math.floor(Math.random() * rows) + 0.5) * GRID_SIZE
              : (Math.floor(Math.random() * cols) + 0.5) * GRID_SIZE;
          } else if (b.dir === -1 && b.pos + b.length < -40) {
            b.pos = span + 40;
            b.lane = b.horizontal
              ? (Math.floor(Math.random() * rows) + 0.5) * GRID_SIZE
              : (Math.floor(Math.random() * cols) + 0.5) * GRID_SIZE;
          }
        }

        const rgb = palette[b.colorIndex];
        const headX = b.horizontal ? b.pos : b.lane;
        const headY = b.horizontal ? b.lane : b.pos;
        const tailX = b.horizontal ? b.pos - b.dir * b.length : b.lane;
        const tailY = b.horizontal ? b.lane : b.pos - b.dir * b.length;

        const grad = ctx.createLinearGradient(tailX, tailY, headX, headY);
        const peakAlpha = isDark ? b.alpha : b.alpha * 0.65;
        grad.addColorStop(0, `rgba(${rgb}, 0)`);
        grad.addColorStop(0.7, `rgba(${rgb}, ${(peakAlpha * 0.45).toFixed(3)})`);
        grad.addColorStop(1, `rgba(${rgb}, ${peakAlpha.toFixed(3)})`);

        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.stroke();

        // Glowing beam head
        ctx.fillStyle = `rgba(${rgb}, ${Math.min(1, peakAlpha + 0.2).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(headX, headY, 2.1, 0, Math.PI * 2);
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
      pointer.targetAlpha = 1;
    }

    function handlePointerLeave() {
      pointer.targetAlpha = 0;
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
      {/* Slow-drifting jewel-tone ambient glow */}
      <div className="ambient-orb-a absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full bg-[#0D395C]/15 blur-[110px] dark:bg-[#0D395C]/30" />
      <div className="ambient-orb-b absolute -right-40 top-1/4 h-[580px] w-[580px] rounded-full bg-[#2D3562]/15 blur-[120px] dark:bg-[#2D3562]/30" />
      <div className="ambient-orb-c absolute -bottom-40 left-1/4 h-[500px] w-[500px] rounded-full bg-[#572153]/12 blur-[120px] dark:bg-[#572153]/24" />

      {/* Cyber-grid lattice with traveling data beams */}
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" />
    </div>
  );
}
