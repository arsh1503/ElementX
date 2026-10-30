
const base = (size, strokeWidth, style, color, extraProps, children) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color || "currentColor"}
    strokeWidth={strokeWidth}
    strokeLinecap="round"
    strokeLinejoin="round"
    style={style}
    {...extraProps}
  >
    {children}
  </svg>
);

const make = (children) =>
  function Icon({ size = 16, color, strokeWidth = 2, style, ...rest }) {
    return base(size, strokeWidth, style, color, rest, children);
  };

export const Atom = make(
  <>
    <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" />
    <ellipse cx="12" cy="12" rx="9" ry="4" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(60 12 12)" />
    <ellipse cx="12" cy="12" rx="9" ry="4" transform="rotate(120 12 12)" />
  </>
);

export const Sun = make(
  <>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M2 12h2M20 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </>
);

export const Moon = make(<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5Z" />);

export const Menu = make(<path d="M3 6h18M3 12h18M3 18h18" />);

export const Mail = make(
  <>
    <rect x="2.5" y="4.5" width="19" height="15" rx="2" />
    <path d="m3 6 9 7 9-7" />
  </>
);

export const Phone = make(
  <path d="M4.5 3h3l2 5-2.3 1.7a12 12 0 0 0 5.6 5.6L14.5 13l5 2v3a2 2 0 0 1-2.2 2A17 17 0 0 1 3 5.2 2 2 0 0 1 4.5 3Z" />
);

export const Users = make(
  <>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M2.8 20a6.2 6.2 0 0 1 12.4 0" />
    <path d="M16.5 5.2a3.2 3.2 0 0 1 0 6.2M21.2 20a6 6 0 0 0-4.6-6.4" />
  </>
);

export const FlaskConical = make(
  <>
    <path d="M9 2h6M10 2v6.5L4.8 18a2 2 0 0 0 1.8 3h10.8a2 2 0 0 0 1.8-3L14 8.5V2" />
    <path d="M7.5 15h9" />
  </>
);

export const Check = make(<path d="M20 6 9 17l-5-5" />);

export const X = make(<path d="M18 6 6 18M6 6l12 12" />);

export const Plus = make(<path d="M12 5v14M5 12h14" />);

export const Search = make(
  <>
    <circle cx="11" cy="11" r="7" />
    <path d="m21 21-4.3-4.3" />
  </>
);

export const Grid3x3 = make(
  <>
    <rect x="3" y="3" width="18" height="18" rx="1.5" />
    <path d="M3 9h18M3 15h18M9 3v18M15 3v18" />
  </>
);

export const List = make(<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01" />);

export const Columns3 = make(
  <>
    <rect x="3" y="4" width="18" height="16" rx="1.5" />
    <path d="M9 4v16M15 4v16" />
  </>
);

export const ChevronRight = make(<path d="m9 6 6 6-6 6" />);
export const ChevronLeft = make(<path d="m15 6-6 6 6 6" />);

export const Shuffle = make(
  <>
    <path d="M3 6h3.6a3 3 0 0 1 2.5 1.4L14 17a3 3 0 0 0 2.5 1.4H21M18 4l3 2.5L18 9M18 15l3 2.5L18 20M3 18h3.6a3 3 0 0 0 2.5-1.4l.7-1" />
    <path d="M13 7.4A3 3 0 0 1 15.5 6H21" />
  </>
);

export const Clock = make(
  <>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3.2 2" />
  </>
);

export const Trophy = make(
  <>
    <path d="M7 4h10v5a5 5 0 0 1-10 0V4Z" />
    <path d="M7 5H4a3 3 0 0 0 3 4M17 5h3a3 3 0 0 1-3 4" />
    <path d="M12 14v3M9 20.5h6M9.5 20.5V17h5v3.5" />
  </>
);

export const RotateCcw = make(
  <>
    <path d="M3 12a9 9 0 1 0 3-6.7" />
    <path d="M3 4v5h5" />
  </>
);

export const Calculator = make(
  <>
    <rect x="4" y="2" width="16" height="20" rx="2" />
    <path d="M8 6h8M8 11h.01M12 11h.01M16 11h.01M8 15h.01M12 15h.01M16 15h.01M8 19h.01M12 19h.01M16 19h.01" />
  </>
);

export const Divide = make(
  <>
    <circle cx="12" cy="6.5" r="1.3" fill="currentColor" stroke="none" />
    <path d="M5 12h14" />
    <circle cx="12" cy="17.5" r="1.3" fill="currentColor" stroke="none" />
  </>
);

export const Percent = make(
  <>
    <path d="M19 5 5 19" />
    <circle cx="6.5" cy="6.5" r="2.2" />
    <circle cx="17.5" cy="17.5" r="2.2" />
  </>
);

export const Droplet = make(<path d="M12 2.5s7 7.7 7 12.3a7 7 0 1 1-14 0c0-4.6 7-12.3 7-12.3Z" />);

export const TestTube2 = make(
  <>
    <path d="M9 2 20 13M14.5 6.5 4.2 16.8a3.5 3.5 0 0 0 4.95 4.95L19.5 11.5" />
    <path d="M8 15.5c1.5 1.2 3.3 1.2 4.8 0" />
  </>
);

export const Beaker = make(
  <>
    <path d="M9 2h6M10 2v7L4.6 18.4A2 2 0 0 0 6.4 21h11.2a2 2 0 0 0 1.8-2.6L14 9V2" />
    <path d="M6.5 14.5h11" />
  </>
);

export const Layers = make(
  <>
    <path d="m12 2 9 5-9 5-9-5 9-5Z" />
    <path d="m3 12 9 5 9-5M3 17l9 5 9-5" />
  </>
);

export const ShoppingCart = make(
  <>
    <circle cx="9" cy="20" r="1.5" />
    <circle cx="18" cy="20" r="1.5" />
    <path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h9.1a1 1 0 0 0 1-.8L21 7H6" />
  </>
);

export const Minus = make(<path d="M5 12h14" />);

export const Trash2 = make(
  <>
    <path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6" />
    <path d="M10 11v5M14 11v5" />
  </>
);

export const AlertTriangle = make(
  <>
    <path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
    <path d="M12 9v4M12 17h.01" />
  </>
);
