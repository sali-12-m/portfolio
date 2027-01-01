"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowDownRight, ArrowUpRight, Mail, Terminal } from "lucide-react";
import LocalTimeBadge from "@/components/ui/LocalTimeBadge";
import Magnetic from "@/components/ui/Magnetic";
import { site } from "@/data/site";

const settle = [0.16, 1, 0.3, 1];
const RING_ITEMS = [...site.marqueeItems, ...site.marqueeItems];
const PANEL_STEP = 360 / RING_ITEMS.length;
const RING_WIDTH_RATIO = (2 * Math.sin(Math.PI / RING_ITEMS.length) * 1.007).toFixed(5);

function shortestAngleDelta(current, target) {
  return (((target - current) % 360) + 540) % 360 - 180;
}

function getFrontPanelIndex(angle) {
  const raw = Math.round(-angle / PANEL_STEP);
  return ((raw % RING_ITEMS.length) + RING_ITEMS.length) % RING_ITEMS.length;
}

function InteractiveSkillsRing() {
  const ringRef = useRef(null);
  const angleRef = useRef(0);
  const targetAngleRef = useRef(null);
  const velocityRef = useRef(0);
  const directionRef = useRef(1);
  const dragRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    lastX: 0,
    lastTime: 0,
    startAngle: 0,
    moved: false,
  });

  const [isPaused, setIsPaused] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setIsPaused(true);
    }
  }, []);

  useEffect(() => {
    let rafId;
    let lastTime = performance.now();

    function tick(now) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (dragRef.current.active) {
        // Angle is updated directly by pointer movement while dragging
      } else if (targetAngleRef.current !== null) {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) < 0.05) {
          angleRef.current = targetAngleRef.current;
          targetAngleRef.current = null;
        } else {
          angleRef.current += diff * Math.min(1, dt * 10);
        }
      } else if (Math.abs(velocityRef.current) > 0.2) {
        angleRef.current += velocityRef.current * dt;
        velocityRef.current *= Math.exp(-5.5 * dt);
      } else if (!isPaused) {
        angleRef.current -= directionRef.current * (360 / 56) * dt;
      }

      if (ringRef.current) {
        ringRef.current.style.transform = `rotateY(${angleRef.current}deg)`;
      }

      rafId = requestAnimationFrame(tick);
    }

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isPaused]);

  useEffect(() => {
    function handleWindowPointerMove(event) {
      if (!dragRef.current.active) return;
      if (
        dragRef.current.pointerId !== null &&
        event.pointerId !== dragRef.current.pointerId
      ) {
        return;
      }

      const dxTotal = event.clientX - dragRef.current.startX;
      if (Math.abs(dxTotal) > 5) {
        dragRef.current.moved = true;
      }

      const now = performance.now();
      const dt = Math.max(0.008, (now - dragRef.current.lastTime) / 1000);
      const dxStep = event.clientX - dragRef.current.lastX;
      const degDelta = dxStep * 0.24;

      if (Math.abs(dxStep) > 0.5) {
        directionRef.current = dxStep < 0 ? 1 : -1;
      }

      velocityRef.current = Math.max(-180, Math.min(180, degDelta / dt));
      angleRef.current = dragRef.current.startAngle + dxTotal * 0.24;

      dragRef.current.lastX = event.clientX;
      dragRef.current.lastTime = now;
    }

    function handleWindowPointerUp(event) {
      if (!dragRef.current.active) return;
      if (
        event?.pointerId !== undefined &&
        dragRef.current.pointerId !== null &&
        event.pointerId !== dragRef.current.pointerId
      ) {
        return;
      }

      const didDrag = dragRef.current.moved;
      dragRef.current.active = false;
      dragRef.current.pointerId = null;

      if (didDrag) {
        setIsPaused(true);
        setSelectedIndex(null);
        setTimeout(() => {
          dragRef.current.moved = false;
        }, 0);
      }
    }

    window.addEventListener("pointermove", handleWindowPointerMove);
    window.addEventListener("pointerup", handleWindowPointerUp);
    window.addEventListener("pointercancel", handleWindowPointerUp);
    return () => {
      window.removeEventListener("pointermove", handleWindowPointerMove);
      window.removeEventListener("pointerup", handleWindowPointerUp);
      window.removeEventListener("pointercancel", handleWindowPointerUp);
    };
  }, []);

  function handlePointerDown(event) {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    targetAngleRef.current = null;
    velocityRef.current = 0;
    const now = performance.now();
    dragRef.current = {
      active: true,
      pointerId: event.pointerId ?? null,
      startX: event.clientX,
      lastX: event.clientX,
      lastTime: now,
      startAngle: angleRef.current,
      moved: false,
    };
  }

  function handleWheel(event) {
    if (Math.abs(event.deltaX) <= Math.abs(event.deltaY)) return;
    if (Math.abs(event.deltaX) < 1) return;
    targetAngleRef.current = null;
    velocityRef.current = 0;
    setIsPaused(true);
    setSelectedIndex(null);
    directionRef.current = event.deltaX > 0 ? 1 : -1;
    angleRef.current -= event.deltaX * 0.14;
  }

  function handlePanelClick(index) {
    if (dragRef.current.moved) return;
    velocityRef.current = 0;

    if (isPaused && (selectedIndex === index || selectedIndex === null)) {
      setSelectedIndex(null);
      setIsPaused(false);
      targetAngleRef.current = null;
      return;
    }

    setIsPaused(true);
    setSelectedIndex(index);
    targetAngleRef.current =
      angleRef.current + shortestAngleDelta(angleRef.current, -index * PANEL_STEP);
  }

  function handleKeyDown(event) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    setIsPaused(true);
    velocityRef.current = 0;
    const baseAngle = targetAngleRef.current ?? angleRef.current;
    const nextIndex =
      (((getFrontPanelIndex(baseAngle) + delta) % RING_ITEMS.length) +
        RING_ITEMS.length) %
      RING_ITEMS.length;
    setSelectedIndex(nextIndex);
    targetAngleRef.current =
      angleRef.current + shortestAngleDelta(angleRef.current, -nextIndex * PANEL_STEP);
  }

  return (
    <div className="relative overflow-hidden py-2">
      <div
        aria-hidden="true"
        className="jewel-gradient pointer-events-none absolute left-1/2 top-1/2 h-36 w-[min(96vw,1100px)] -translate-x-1/2 -translate-y-1/2 rounded-full opacity-15 blur-3xl dark:opacity-30"
      />

      <div className="mx-auto w-full max-w-[1360px] px-4 sm:px-8">
        <div className="marquee-3d-mask relative w-full">
          <div
            onPointerDown={handlePointerDown}
            onWheel={handleWheel}
            onKeyDown={handleKeyDown}
            onDragStart={(event) => event.preventDefault()}
            style={{ "--ring-ratio": RING_WIDTH_RATIO }}
            className="marquee-3d-viewport relative h-[236px] w-full cursor-grab select-none touch-pan-y overscroll-x-contain active:cursor-grabbing sm:h-[248px] lg:h-[290px]"
          >
            <div className="marquee-3d-stage">
              <div
                ref={ringRef}
                className="marquee-3d-ring"
                style={{ "--panel-step": `${PANEL_STEP}deg` }}
              >
                {RING_ITEMS.map((item, index) => {
                  const isSelected = selectedIndex === index;
                  const dotColor =
                    index % 3 === 0
                      ? "bg-[#2D3562] dark:bg-[#A5B4FC]"
                      : index % 3 === 1
                        ? "bg-[#0D395C] dark:bg-[#7CC4FA]"
                        : "bg-[#572153] dark:bg-[#E0A3D8]";

                  return (
                    <button
                      key={`${item}-${index}`}
                      type="button"
                      onClick={() => handlePanelClick(index)}
                      aria-pressed={isSelected}
                      className={`marquee-3d-panel group flex cursor-grab touch-none items-center justify-center gap-2 border px-2.5 text-center text-[10.5px] font-medium transition-colors duration-200 active:cursor-grabbing sm:px-3.5 sm:text-xs md:text-[13px] ${
                        isSelected
                          ? "border-[#2D3562] bg-white text-[#2D3562] dark:border-[#A5B4FC] dark:bg-[#111930] dark:text-[#EEF2FF]"
                          : "border-[#D5DCEB]/90 bg-white/95 text-[#14192B] hover:border-[#2D3562] dark:border-[#1D2742] dark:bg-[#0C1222]/95 dark:text-[#EEF2FF] dark:hover:border-[#A5B4FC]/70 dark:hover:bg-[#111930]"
                      }`}
                      style={{ "--panel-index": index }}
                    >
                      <span
                        aria-hidden="true"
                        className={`jewel-gradient pointer-events-none absolute inset-x-0 top-0 h-[2px] transition-opacity duration-200 ${
                          isSelected ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                        }`}
                      />
                      <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${dotColor}`} />
                      <span className="truncate tracking-tight">{item}</span>
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute bottom-1.5 right-1.5 font-mono text-[10px] text-[#4A5470]/45 dark:text-[#96A3C2]/40"
                      >
                        /
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </div>
      <p className="sr-only">{site.marqueeItems.join(", ")}</p>
    </div>
  );
}

export default function Hero({ avatarUrl = null, codeforces = null, contacts = null }) {
  const [photoFailed, setPhotoFailed] = useState(false);
  const [cfStats, setCfStats] = useState(codeforces);
  const info = contacts || site;

  useEffect(() => {
    setPhotoFailed(false);
  }, [avatarUrl]);

  useEffect(() => {
    setCfStats(codeforces);
  }, [codeforces]);

  useEffect(() => {
    if (cfStats?.solvedCount !== null && cfStats?.solvedCount !== undefined) {
      return undefined;
    }

    let cancelled = false;
    fetch("/api/codeforces")
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!cancelled && data?.stats) {
          setCfStats(data.stats);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, [cfStats?.solvedCount]);

  const cfProfileUrl = cfStats?.profileUrl || site.codeforces;
  const metrics = [
    { value: "3", label: "Featured engineering case studies" },
    { value: "201 / 429", label: "Zod & Redis guarded contact API" },
    {
      value: cfStats?.solvedCount != null ? String(cfStats.solvedCount) : "—",
      label: "Codeforces solved",
      href: cfProfileUrl,
    },
    { value: "Next.js 16", label: "App Router & MongoDB stack" },
  ];

  const telegramHref = info.telegramUrl || site.telegramUrl;

  return (
    <section id="home" className="relative overflow-x-clip">
      <div className="mx-auto max-w-[1200px] px-5 pb-12 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4, ease: settle }}
          className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-zinc-200 pb-6 dark:border-zinc-800"
        >
          <div className="flex items-center gap-2 text-xs text-[#4A5470] dark:text-[#96A3C2]">
            <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>{info.location || site.location}</span>
            <span aria-hidden="true">&middot;</span>
            <span className="font-medium text-[#2D3562] dark:text-[#A5B4FC]">
              Available for internships &amp; projects
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <LocalTimeBadge />
            <span className="hidden text-zinc-300 dark:text-zinc-700 sm:inline" aria-hidden="true">
              &middot;
            </span>
            <span className="font-mono text-xs text-[#0D395C] dark:text-[#7CC4FA]">
              AI &middot; Full-Stack &middot; Security
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-14 lg:grid-cols-[auto_minmax(0,1fr)] lg:gap-28 xl:gap-36">
          {/* Left column: portrait side-by-side with intro */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: settle }}
            className="flex justify-center lg:justify-start"
          >
            <div className="group relative">
              <div
                aria-hidden="true"
                className="jewel-gradient pointer-events-none absolute -inset-2 rounded-full opacity-20 blur-xl transition-opacity duration-500 group-hover:opacity-45 dark:opacity-30 dark:group-hover:opacity-55"
              />
              <div className="relative h-56 w-56 shrink-0 overflow-hidden rounded-full border border-[#D5DCEB] bg-white ring-1 ring-[#2D3562]/25 ring-offset-8 ring-offset-[#F4F6FB] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.015] dark:border-[#1D2742] dark:bg-[#0C1222] dark:ring-[#A5B4FC]/25 dark:ring-offset-[#050811] sm:h-72 sm:w-72 lg:h-[280px] lg:w-[280px] xl:h-[300px] xl:w-[300px]">
                {avatarUrl && !photoFailed ? (
                  <img
                    src={avatarUrl}
                    alt={`Portrait of ${site.name}`}
                    onError={() => setPhotoFailed(true)}
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="bg-subtle-grid flex h-full w-full select-none flex-col items-center justify-center text-center">
                    <span className="font-display text-6xl font-bold tracking-tight text-[#2D3562] dark:text-[#EEF2FF] sm:text-7xl">
                      {site.shortName}
                    </span>
                  </div>
                )}
              </div>
            </div>
          </motion.div>

          {/* Right column: identity, editorial headline, pitch, CTAs */}
          <div className="flex flex-col justify-between py-2">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.48, delay: 0.04, ease: settle }}
                className="mb-6"
              >
                <div className="font-display text-2xl font-bold tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-3xl">
                  {site.name}
                </div>
                <p className="mt-1.5 text-sm font-medium text-[#0D395C] dark:text-[#7CC4FA] sm:text-base">
                  {site.role}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: 0.1, ease: settle }}
                className="font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#14192B] dark:text-[#EEF2FF]"
              >
                Building software that feels{" "}
                <span className="font-serif font-normal italic text-[#572153] dark:text-[#E0A3D8]">
                  clean, reliable
                </span>{" "}
                and engineered to last.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.16, ease: settle }}
                className="mt-6 max-w-[56ch] text-base leading-relaxed text-zinc-600 dark:text-zinc-400 sm:text-lg"
              >
                {site.pitch}
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.24, ease: settle }}
              className="mt-9 flex flex-wrap items-center gap-3.5"
            >
              <Magnetic>
                <Link
                  href="/#projects"
                  className="group inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-lg bg-[#2D3562] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#572153] hover:shadow-[0_12px_28px_-10px_rgba(87,33,83,0.55)] dark:hover:bg-[#36407A] dark:hover:shadow-[0_12px_28px_-10px_rgba(165,180,252,0.35)]"
                >
                  <span>Explore my work</span>
                  <ArrowDownRight
                    className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Magnetic>

              <Magnetic>
                <Link
                  href="/#contact"
                  className="inline-flex shrink-0 items-center whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-white px-6 py-3 text-sm font-semibold text-[#14192B] transition-colors duration-200 hover:border-[#0D395C] hover:text-[#0D395C] dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF] dark:hover:border-[#7CC4FA] dark:hover:text-[#7CC4FA]"
                >
                  Contact me
                </Link>
              </Magnetic>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent("open-dev-terminal"))}
                className="group inline-flex shrink-0 cursor-pointer items-center gap-2 whitespace-nowrap rounded-lg border border-[#D5DCEB] bg-[#F4F6FB] px-4 py-3 font-mono text-xs font-medium text-[#4A5470] transition-colors duration-200 hover:border-[#2D3562] hover:text-[#2D3562] dark:border-[#1D2742] dark:bg-[#080D1A] dark:text-[#96A3C2] dark:hover:border-[#A5B4FC] dark:hover:text-[#A5B4FC]"
                title="Open interactive terminal (⌘K / Ctrl+K)"
              >
                <Terminal
                  className="h-3.5 w-3.5 transition-transform duration-200 group-hover:scale-110"
                  aria-hidden="true"
                />
                <span>Shell</span>
              </button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: settle }}
              className="mt-6 flex flex-wrap items-center gap-2.5"
            >
              {(info.github || site.github) && (
                <Magnetic strength={0.32}>
                  <a
                    href={info.github || site.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="GitHub profile"
                    className="group flex h-9 w-9 items-center justify-center rounded-lg border border-[#D5DCEB] bg-white text-[#14192B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D3562] hover:shadow-sm dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#EEF2FF] dark:hover:border-[#A5B4FC]"
                  >
                    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                      <path d="M12 2.4C6.7 2.4 2.4 6.7 2.4 12C2.4 16.25 5.15 19.85 8.95 21.1C9.45 21.2 9.65 20.9 9.65 20.6V18.75C6.95 19.35 6.4 17.5 6.4 17.5C5.95 16.35 5.3 16.05 5.3 16.05C4.4 15.45 5.35 15.45 5.35 15.45C6.35 15.5 6.85 16.45 6.85 16.45C7.75 17.95 9.15 17.5 9.7 17.25C9.8 16.6 10.05 16.15 10.35 15.9C8.2 15.65 5.95 14.85 5.95 11.15C5.95 10.1 6.35 9.25 6.95 8.55C6.85 8.3 6.5 7.3 7.05 5.95C7.05 5.95 7.9 5.7 9.7 6.9C10.45 6.7 11.2 6.6 12 6.6C12.8 6.6 13.55 6.7 14.3 6.9C16.1 5.7 16.95 5.95 16.95 5.95C17.5 7.3 17.15 8.3 17.05 8.55C17.65 9.25 18.05 10.1 18.05 11.15C18.05 14.85 15.8 15.65 13.65 15.9C14 16.2 14.3 16.8 14.3 17.75V20.6C14.3 20.9 14.5 21.2 15 21.1C18.85 19.85 21.6 16.25 21.6 12C21.6 6.7 17.3 2.4 12 2.4Z" />
                    </svg>
                  </a>
                </Magnetic>
              )}

              {(info.linkedin || site.linkedin) && (
                <Magnetic strength={0.32}>
                  <a
                    href={info.linkedin || site.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="LinkedIn profile"
                    className="group flex h-9 w-9 items-center justify-center rounded-lg border border-[#D5DCEB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D3562] hover:shadow-sm dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                      <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#0A66C2" />
                      <circle cx="8" cy="8.2" r="1.35" fill="white" />
                      <path d="M8 11V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" />
                      <path d="M12.2 17V11M12.2 13.1C12.2 11.7 13.3 10.8 14.6 10.8C16 10.8 16.8 11.7 16.8 13.2V17" stroke="white" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </a>
                </Magnetic>
              )}

              {telegramHref && (
                <Magnetic strength={0.32}>
                  <a
                    href={telegramHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label="Telegram"
                    className="group flex h-9 w-9 items-center justify-center rounded-lg border border-[#D5DCEB] bg-white transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D3562] hover:shadow-sm dark:border-[#1D2742] dark:bg-[#0C1222] dark:hover:border-[#A5B4FC]"
                  >
                    <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true">
                      <circle cx="12" cy="12" r="9.5" fill="#229ED9" />
                      <path
                        d="M16.9 7.6L6.4 11.7C5.7 12 5.7 12.4 6.3 12.6L9 13.4L15.2 9.5C15.5 9.3 15.8 9.4 15.5 9.7L10.5 14.2L10.3 17C10.6 17 10.7 16.9 10.9 16.7L12.3 15.3L15.1 17.4C15.6 17.7 16 17.5 16.1 16.9L17.9 8.5C18.1 7.7 17.6 7.3 16.9 7.6Z"
                        fill="white"
                      />
                    </svg>
                  </a>
                </Magnetic>
              )}

              {(info.email || site.email) && (
                <Magnetic strength={0.32}>
                  <a
                    href={`mailto:${info.email || site.email}`}
                    aria-label="Send email"
                    className="group flex h-9 w-9 items-center justify-center rounded-lg border border-[#D5DCEB] bg-white text-[#2D3562] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#2D3562] hover:shadow-sm dark:border-[#1D2742] dark:bg-[#0C1222] dark:text-[#A5B4FC] dark:hover:border-[#A5B4FC]"
                  >
                    <Mail className="h-4 w-4 transition-transform duration-200 group-hover:scale-110" aria-hidden="true" />
                  </a>
                </Magnetic>
              )}
            </motion.div>
          </div>
        </div>

        {/* 4-column metrics strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.34, ease: settle }}
          className="mt-12 grid grid-cols-2 gap-6 border-t border-zinc-200 pt-8 dark:border-zinc-800 sm:mt-16 sm:gap-8 md:grid-cols-4"
        >
          {metrics.map((metric, idx) => (
            <motion.div
              key={metric.label}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.36 + idx * 0.05, ease: settle }}
              className="group rounded-xl p-2 -m-2 transition-colors hover:bg-white/70 dark:hover:bg-[#0C1222]/70"
            >
              <div className="font-display text-2xl font-bold tabular-nums tracking-tight text-[#0B0D12] dark:text-[#F4F5F7] sm:text-3xl">
                {metric.href ? (
                  <a
                    href={metric.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-baseline gap-1.5 transition-colors hover:text-[#2D3562] dark:hover:text-[#A5B4FC]"
                  >
                    <span>{metric.value}</span>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 text-zinc-400 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  metric.value
                )}
              </div>
              <div className="mt-1 text-xs text-zinc-600 dark:text-zinc-400 sm:text-sm">
                {metric.label}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <InteractiveSkillsRing />
    </section>
  );
}
