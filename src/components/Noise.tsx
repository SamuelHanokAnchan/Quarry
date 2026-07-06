export default function Noise() {
  return (
    <svg
      aria-hidden
      className="pointer-events-none fixed inset-0 z-[9999] h-full w-full opacity-[0.035] mix-blend-overlay"
    >
      <filter id="noise-filter">
        <feTurbulence
          type="fractalNoise"
          baseFrequency="0.85"
          numOctaves="2"
          stitchTiles="stitch"
        />
      </filter>
      <rect width="100%" height="100%" filter="url(#noise-filter)" />
    </svg>
  );
}
