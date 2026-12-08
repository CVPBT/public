function PurposeFlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(73,199,253,0.16),transparent_60%)]" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-100"
      >
        <defs>
          <linearGradient id="purpose-flow" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#49C7FD" stopOpacity="0" />
            <stop offset="0.12" stopColor="#49C7FD" stopOpacity="0.75" />
            <stop offset="0.5" stopColor="#1A6FB8" stopOpacity="0.7" />
            <stop offset="0.86" stopColor="#49C7FD" stopOpacity="0.85" />
            <stop offset="1" stopColor="#49C7FD" stopOpacity="0" />
          </linearGradient>
          <filter
            id="purpose-flow-glow"
            x="-10%"
            y="-20%"
            width="120%"
            height="140%"
          >
            <feGaussianBlur stdDeviation="2.5" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <g
          stroke="url(#purpose-flow)"
          strokeLinecap="round"
          filter="url(#purpose-flow-glow)"
        >
          <path
            d="M-60 270 C 250 250 430 220 760 235 S 1200 270 1500 250"
            strokeWidth="1.2"
          />
          <path
            d="M-60 285 C 250 265 430 235 760 250 S 1200 285 1500 265"
            strokeWidth="1.6"
          />
          <path
            d="M-60 300 C 250 280 430 250 760 265 S 1200 300 1500 280"
            strokeWidth="1.2"
          />
          <path
            d="M-60 315 C 250 295 430 265 760 280 S 1200 315 1500 295"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M-60 255 C 280 235 500 205 800 220 S 1180 255 1500 235"
            strokeWidth="0.8"
            opacity="0.6"
          />
        </g>
      </svg>
    </div>
  );
}

export { PurposeFlow };
