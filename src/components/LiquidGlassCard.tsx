export default function LiquidGlassCard() {
  return (
    <div
      className="liquid-glass-border relative z-10 flex h-[200px] w-[200px] translate-y-[-50px] flex-col justify-between rounded-2xl p-4"
      style={{
        background: "rgba(255, 255, 255, 0.01)",
        backgroundBlendMode: "luminosity",
        backdropFilter: "blur(4px)",
        WebkitBackdropFilter: "blur(4px)",
        boxShadow: "inset 0 1px 1px rgba(255, 255, 255, 0.1)",
      }}
    >
      <span className="text-[14px] text-white/60">[ 2025 ]</span>

      <div className="flex flex-col gap-2">
        <p className="text-[18px] leading-snug text-white">
          <span className="font-serif-italic italic">Discovered</span>, not invented
        </p>
        <p className="text-[11px] leading-snug text-white/50">
          We go looking before we generate anything.
        </p>
      </div>
    </div>
  );
}
