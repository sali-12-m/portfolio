"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";

/**
 * Hydration-safe live local time indicator (EAT / UTC+3) with subtle pulsing indicator.
 */
export default function LocalTimeBadge({ className = "" }) {
  const [timeText, setTimeText] = useState("");

  useEffect(() => {
    function formatNow() {
      return new Intl.DateTimeFormat("en-US", {
        timeZone: "Africa/Addis_Ababa",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
      }).format(new Date());
    }

    setTimeText(formatNow());
    const id = setInterval(() => setTimeText(formatNow()), 15000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-mono text-xs tabular-nums text-[#4A5470] dark:text-[#96A3C2] ${className}`}
      title="Local time (UTC+3)"
    >
      <Clock className="h-3.5 w-3.5 text-[#0D395C] dark:text-[#7CC4FA]" aria-hidden="true" />
      <span>{timeText ? `${timeText} EAT` : "UTC+3"}</span>
    </span>
  );
}
