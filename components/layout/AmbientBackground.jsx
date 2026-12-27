export default function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      {/* Subtle architectural dot grid */}
      <div className="bg-subtle-grid absolute inset-0 opacity-80" />

      {/* Slow-drifting jewel-tone ambient orbs (GPU transform-only) */}
      <div className="ambient-orb-a absolute -left-32 -top-32 h-[520px] w-[520px] rounded-full bg-[#0D395C]/15 blur-[110px] dark:bg-[#0D395C]/30" />
      <div className="ambient-orb-b absolute -right-40 top-1/4 h-[560px] w-[560px] rounded-full bg-[#2D3562]/15 blur-[120px] dark:bg-[#2D3562]/30" />
      <div className="ambient-orb-c absolute -bottom-40 left-1/4 h-[480px] w-[480px] rounded-full bg-[#572153]/12 blur-[120px] dark:bg-[#572153]/25" />
    </div>
  );
}
