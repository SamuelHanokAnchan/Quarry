export function GridLines() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden md:block">
      <div className="absolute inset-y-0 left-1/4 w-px bg-white/10" />
      <div className="absolute inset-y-0 left-1/2 w-px bg-white/10" />
      <div className="absolute inset-y-0 left-3/4 w-px bg-white/10" />
    </div>
  );
}

export function CenterGlow() {
  return (
    <div className="pointer-events-none absolute inset-x-0 top-0 flex justify-center">
      <svg
        width="1200"
        height="500"
        viewBox="0 0 1200 500"
        fill="none"
        className="w-[150%] max-w-none md:w-full"
      >
        <defs>
          <filter id="glow-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="25" />
          </filter>
          <radialGradient id="glow-color" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5ed29c" stopOpacity="0.55" />
            <stop offset="55%" stopColor="#0f766e" stopOpacity="0.25" />
            <stop offset="100%" stopColor="#070b0a" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse
          cx="600"
          cy="120"
          rx="480"
          ry="160"
          fill="url(#glow-color)"
          filter="url(#glow-blur)"
        />
      </svg>
    </div>
  );
}
