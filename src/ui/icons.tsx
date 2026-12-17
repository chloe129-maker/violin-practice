const common = {
  width: 26,
  height: 26,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  'aria-hidden': true,
};

export const IconLearn = () => (
  <svg {...common}>
    <path d="M3 5.5C5.5 4.5 8.5 4.5 12 6.5c3.5-2 6.5-2 9-1v13c-2.5-1-5.5-1-9 1-3.5-2-6.5-2-9-1z" />
    <path d="M12 6.5v13" />
  </svg>
);

export const IconTuner = () => (
  <svg {...common}>
    <path d="M4 16a8 8 0 0 1 16 0" />
    <path d="M12 16l4-6" />
    <circle cx="12" cy="16" r="1.4" fill="currentColor" />
    <path d="M4 20h16" />
  </svg>
);

export const IconDrone = () => (
  <svg {...common}>
    <path d="M2 12h2M6 8v8M10 5v14M14 8v8M18 10v4M22 12h-2" />
  </svg>
);

export const IconMetronome = () => (
  <svg {...common}>
    <path d="M9 3h6l4 18H5z" />
    <path d="M12 17l5-11" />
    <path d="M7.5 14h9" />
  </svg>
);

export const IconPlay = () => (
  <svg {...common} fill="currentColor" stroke="none">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

export const IconStop = () => (
  <svg {...common} fill="currentColor" stroke="none">
    <rect x="6.5" y="6.5" width="11" height="11" rx="1.5" />
  </svg>
);

export const IconCheck = () => (
  <svg {...common}>
    <path d="M5 12.5l4.5 4.5L19 7.5" />
  </svg>
);

export const IconBack = () => (
  <svg {...common}>
    <path d="M15 5l-7 7 7 7" />
  </svg>
);

export const IconTarget = () => (
  <svg {...common}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="4.5" />
    <circle cx="12" cy="12" r="1" fill="currentColor" />
  </svg>
);
