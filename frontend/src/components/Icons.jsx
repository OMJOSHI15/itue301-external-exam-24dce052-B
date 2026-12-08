// One authored stroke icon set (24px grid, 1.75 stroke) so every screen shares the same icon weight
const Svg = ({ children, size = 18, ...rest }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75"
    strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" {...rest}>
    {children}
  </svg>
);

export const CalendarIcon = (p) => (
  <Svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M3.5 10h17M8 3v4M16 3v4" /></Svg>
);
export const ClockIcon = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5V12l3 2" /></Svg>
);
export const VideoIcon = (p) => (
  <Svg {...p}><rect x="3" y="6.5" width="12.5" height="11" rx="2" /><path d="m15.5 10.5 5-3v9l-5-3" /></Svg>
);
export const ClinicIcon = (p) => (
  <Svg {...p}><path d="M4 20V9l8-5 8 5v11" /><path d="M10 20v-5h4v5M12 8.5v4M10 10.5h4" /></Svg>
);
export const LogoutIcon = (p) => (
  <Svg {...p}><path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4" /><path d="M10 16l-4-4 4-4M6 12h10" /></Svg>
);
export const PlusIcon = (p) => (
  <Svg {...p}><path d="M12 5v14M5 12h14" /></Svg>
);
export const AlertIcon = (p) => (
  <Svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="M12 7.5v5M12 16h.01" /></Svg>
);
export const CheckIcon = (p) => (
  <Svg {...p}><path d="m5 12.5 4.5 4.5L19 7.5" /></Svg>
);

// MediSlot mark: an amber token tile with a cross, drawn rather than typed
export const MediSlotMark = ({ size = 30 }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" aria-hidden="true" focusable="false">
    <rect x="1" y="1" width="30" height="30" rx="7" fill="#F4B23E" />
    <path d="M16 8.5v15M8.5 16h15" stroke="#0F2436" strokeWidth="3.2" strokeLinecap="round" />
  </svg>
);
