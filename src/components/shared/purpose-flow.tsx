function PurposeFlow() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_72%_45%,rgba(73,199,253,0.10),transparent_60%)]" />
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 520"
        preserveAspectRatio="none"
        fill="none"
        className="absolute inset-0 h-full w-full opacity-60"
      >
        <defs>
          <linearGradient id="purpose-flow" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor="#49C7FD" stopOpacity="0" />
            <stop offset="0.12" stopColor="#49C7FD" stopOpacity="0.55" />
            <stop offset="0.5" stopColor="#1A6FB8" stopOpacity="0.5" />
            <stop offset="0.86" stopColor="#49C7FD" stopOpacity="0.65" />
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
            d="M-60 390 C 250 340 430 140 760 210 S 1200 420 1500 250"
            strokeWidth="1.2"
          />
          <path
            d="M-60 412 C 250 362 430 162 760 232 S 1200 442 1500 272"
            strokeWidth="1.6"
          />
          <path
            d="M-60 434 C 250 384 430 184 760 254 S 1200 464 1500 294"
            strokeWidth="1.2"
          />
          <path
            d="M-60 456 C 250 406 430 206 760 276 S 1200 486 1500 316"
            strokeWidth="0.9"
            opacity="0.7"
          />
          <path
            d="M-60 350 C 280 300 500 100 800 170 S 1180 380 1500 210"
            strokeWidth="0.8"
            opacity="0.6"
          />
        </g>
      </svg>
    </div>
  );
}

export { PurposeFlow };
