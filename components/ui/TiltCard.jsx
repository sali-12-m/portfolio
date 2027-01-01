"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useMotionTemplate, useMotionValue, useSpring } from "motion/react";

/**
 * Adds a restrained 3D perspective tilt and cursor-tracking radial surface
 * highlight on fine-pointer desktop devices without affecting touch scrolling.
 */
export default function TiltCard({
  children,
  className = "",
  maxTilt = 4,
}) {
  const ref = useRef(null);
  const [enabled, setEnabled] = useState(false);

  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);
  const glowX = useMotionValue(50);
  const glowY = useMotionValue(50);
  const glowOpacity = useMotionValue(0);

  const springRX = useSpring(rotateX, { stiffness: 260, damping: 24 });
  const springRY = useSpring(rotateY, { stiffness: 260, damping: 24 });
  const springOpacity = useSpring(glowOpacity, { stiffness: 260, damping: 28 });

  const spotlightBg = useMotionTemplate`radial-gradient(360px circle at ${glowX}% ${glowY}%, rgba(124, 196, 250, 0.14), transparent 70%)`;

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)");
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

    function sync() {
      setEnabled(finePointer.matches && !reducedMotion.matches);
    }

    sync();
    finePointer.addEventListener("change", sync);
    reducedMotion.addEventListener("change", sync);
    return () => {
      finePointer.removeEventListener("change", sync);
      reducedMotion.removeEventListener("change", sync);
    };
  }, []);

  function handlePointerMove(event) {
    if (!enabled || !ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    rotateX.set((0.5 - py) * maxTilt * 2);
    rotateY.set((px - 0.5) * maxTilt * 2);
    glowX.set(px * 100);
    glowY.set(py * 100);
    glowOpacity.set(1);
  }

  function handlePointerLeave() {
    rotateX.set(0);
    rotateY.set(0);
    glowOpacity.set(0);
  }

  return (
    <motion.div
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={
        enabled
          ? {
              transformPerspective: 1000,
              rotateX: springRX,
              rotateY: springRY,
            }
          : undefined
      }
      className={`relative will-change-transform ${className}`}
    >
      {enabled && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBg, opacity: springOpacity }}
          className="pointer-events-none absolute inset-0 z-10 rounded-[inherit]"
        />
      )}
      {children}
    </motion.div>
  );
}
