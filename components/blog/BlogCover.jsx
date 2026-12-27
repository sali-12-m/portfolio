"use client";

import { useEffect, useState } from "react";

export default function BlogCover({
  src,
  alt,
  title,
  tags = [],
  className = "",
}) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  if (src && !failed) {
    return (
      <div
        className={`relative h-full min-h-[200px] w-full overflow-hidden bg-zinc-100 dark:bg-zinc-900 ${className}`}
      >
        <img
          src={src}
          alt={alt}
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex h-full min-h-[200px] w-full select-none flex-col justify-between overflow-hidden bg-[#ECEEF7] p-6 text-[#14192B] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] dark:bg-[#080D1A] dark:text-[#EEF2FF] ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="jewel-gradient absolute inset-x-0 top-0 h-[3px]" aria-hidden="true" />
      <div className="bg-subtle-grid pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 flex items-center justify-between border-b border-[#D5DCEB] pb-3 font-mono text-[11px] text-[#4A5470] dark:border-[#1D2742] dark:text-[#96A3C2]">
        <span>{tags[0] || "Engineering Note"}</span>
        <span className="text-[#0D395C] dark:text-[#7CC4FA]">Article</span>
      </div>

      <div className="relative z-10 my-auto py-3">
        <p className="line-clamp-2 font-display text-lg font-bold leading-snug tracking-tight text-[#14192B] dark:text-[#EEF2FF] sm:text-xl">
          {title}
        </p>
      </div>

      <div className="relative z-10 flex items-center justify-between border-t border-[#D5DCEB] pt-3 font-mono text-[10px] text-[#4A5470] dark:border-[#1D2742] dark:text-[#96A3C2]">
        <span>Salim Mohammed</span>
        <span className="text-[#572153] dark:text-[#E0A3D8]">Read &rarr;</span>
      </div>
    </div>
  );
}
