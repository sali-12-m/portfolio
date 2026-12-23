import Image from "next/image";

export default function ProjectCover({
  src,
  alt,
  title,
  category,
  accent = "from-teal-700 via-teal-800 to-slate-900",
  preload = false,
  className = "",
}) {
  if (src) {
    return (
      <div className={`relative aspect-[16/10] w-full overflow-hidden bg-slate-100 ${className}`}>
        <Image
          src={src}
          alt={alt}
          fill
          preload={preload}
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex aspect-[16/10] w-full flex-col justify-between overflow-hidden bg-gradient-to-br p-5 text-white ${accent} ${className}`}
      role="img"
      aria-label={alt}
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-white/15 px-2.5 py-0.5 font-mono text-[11px] uppercase tracking-wider text-teal-50">
          {category}
        </span>
        <span className="flex gap-1.5" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
          <span className="h-2 w-2 rounded-full bg-white/30" />
        </span>
      </div>
      <p className="font-mono text-lg font-semibold tracking-tight text-white/95 sm:text-xl">
        {title}
      </p>
    </div>
  );
}