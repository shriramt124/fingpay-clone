import type { SVGProps } from "react";

type IconName =
  | "bank"
  | "users"
  | "building"
  | "layers"
  | "card"
  | "user-check"
  | "upi"
  | "fingerprint"
  | "wallet"
  | "receipt"
  | "banknote"
  | "id"
  | "atm"
  | "qr"
  | "store"
  | "coins"
  | "pin"
  | "check"
  | "x"
  | "arrow-down"
  | "cart"
  | "bot"
  | "file"
  | "truck"
  | "calculator"
  | "phone";

export default function Icon({
  name,
  ...props
}: { name: IconName } & SVGProps<SVGSVGElement>) {
  const common = {
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.7,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
    focusable: "false" as const,
    ...props,
  };

  switch (name) {
    case "bank":
      return (
        <svg {...common}>
          <path d="M3 9.5 12 4l9 5.5" />
          <path d="M5 10.5V18M9.5 10.5V18M14.5 10.5V18M19 10.5V18" />
          <path d="M3 20.5h18M3 7.5h18" />
        </svg>
      );
    case "users":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3" />
          <path d="M3.5 20c.4-3.4 2.4-5.2 5.5-5.2s5.1 1.8 5.5 5.2" />
          <path d="M16 5.4a2.8 2.8 0 0 1 0 5.3M17.5 14.9c2 .6 3 2.3 3.2 5.1" />
        </svg>
      );
    case "building":
      return (
        <svg {...common}>
          <path d="M4 21V5.5L12 3v18M12 8.5l8 2V21M2 21h20" />
          <path d="M7 8h2M7 12h2M7 16h2M15.5 13H17M15.5 17H17" />
        </svg>
      );
    case "layers":
      return (
        <svg {...common}>
          <path d="m12 3 9 5-9 5-9-5 9-5Z" />
          <path d="m3 12 9 5 9-5M3 16l9 5 9-5" />
        </svg>
      );
    case "card":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2.2" />
          <path d="M2.5 9.5h19M6 15h4" />
        </svg>
      );
    case "user-check":
      return (
        <svg {...common}>
          <circle cx="9.5" cy="8" r="3.2" />
          <path d="M3.5 20c.4-3.6 2.5-5.5 6-5.5 1.1 0 2.1.2 3 .6" />
          <path d="m15.5 17 2 2 3.5-4" />
        </svg>
      );
    case "upi":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <text
            x="12"
            y="15.3"
            textAnchor="middle"
            fontSize="6.8"
            fontWeight="800"
            fill="currentColor"
            stroke="none"
            fontFamily="Arial, sans-serif"
          >
            UPI
          </text>
        </svg>
      );
    case "fingerprint":
      return (
        <svg {...common}>
          <path d="M5 11a7 7 0 0 1 14 0c0 3.5-1 6.4-2.6 8.5M8 11a4 4 0 0 1 8 0c0 3-.7 5.5-2 7.5M11 11c0 3.2-.5 6-1.7 8.5" />
          <path d="M7.5 15.5c.3 1.5.2 3-.4 4.5" />
        </svg>
      );
    case "wallet":
      return (
        <svg {...common}>
          <path d="M4 6.5h13.5A2.5 2.5 0 0 1 20 9v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7.5A2.5 2.5 0 0 1 5.5 5H17" />
          <path d="M15 12h5v4h-5a2 2 0 0 1 0-4Z" />
        </svg>
      );
    case "receipt":
      return (
        <svg {...common}>
          <path d="M5 3.5h14v18l-2.3-1.6-2.4 1.6-2.3-1.6-2.3 1.6L7.3 20 5 21.5v-18Z" />
          <path d="M8.5 8.5h7M8.5 12h7M8.5 15.5h4" />
        </svg>
      );
    case "banknote":
      return (
        <svg {...common}>
          <rect x="2.5" y="6" width="19" height="12" rx="2" />
          <circle cx="12" cy="12" r="2.5" />
          <path d="M6 9.5v.01M18 14.5v.01" />
        </svg>
      );
    case "id":
      return (
        <svg {...common}>
          <rect x="2.5" y="5" width="19" height="14" rx="2" />
          <circle cx="8" cy="11" r="2" />
          <path d="M4.8 16c.4-1.5 1.5-2.3 3.2-2.3s2.8.8 3.2 2.3M14 10h4M14 13.5h3" />
        </svg>
      );
    case "atm":
      return (
        <svg {...common}>
          <rect x="4" y="3" width="16" height="18" rx="2" />
          <rect x="7" y="6.5" width="10" height="6" rx="1" />
          <path d="M8 16h8M10 19h4" />
        </svg>
      );
    case "qr":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="7" rx="1" />
          <rect x="14" y="3" width="7" height="7" rx="1" />
          <rect x="3" y="14" width="7" height="7" rx="1" />
          <path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17.5 20H21v-3" />
        </svg>
      );
    case "store":
      return (
        <svg {...common}>
          <path d="M4 9.5 5.5 4h13L20 9.5" />
          <path d="M4 9.5a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0" />
          <path d="M5.5 12.2V20h13v-7.8M9.5 20v-4.5h5V20" />
        </svg>
      );
    case "coins":
      return (
        <svg {...common}>
          <ellipse cx="12" cy="6.5" rx="7" ry="3" />
          <path d="M5 6.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
          <path d="M5 11.5v5c0 1.7 3.1 3 7 3s7-1.3 7-3v-5" />
          <path d="M9.5 6.4h5M9.5 11.4h5" />
        </svg>
      );
    case "pin":
      return (
        <svg {...common}>
          <path d="M12 21s6.5-5.5 6.5-11a6.5 6.5 0 1 0-13 0C5.5 15.5 12 21 12 21Z" />
          <circle cx="12" cy="10" r="2.2" />
        </svg>
      );
    case "check":
      return (
        <svg {...common}>
          <path d="m5 12.5 4.5 4.5L19 7.5" />
        </svg>
      );
    case "x":
      return (
        <svg {...common}>
          <path d="m6 6 12 12M18 6 6 18" />
        </svg>
      );
    case "arrow-down":
      return (
        <svg {...common}>
          <path d="m6 9 6 6 6-6" />
        </svg>
      );
    case "cart":
      return (
        <svg {...common}>
          <path d="M3 4h2l2.2 11.2a1.5 1.5 0 0 0 1.5 1.2h8.8a1.5 1.5 0 0 0 1.5-1.2L20.5 8H6" />
          <circle cx="9.5" cy="20" r="1" />
          <circle cx="17.5" cy="20" r="1" />
        </svg>
      );
    case "bot":
      return (
        <svg {...common}>
          <rect x="4" y="7.5" width="16" height="12" rx="3" />
          <path d="M12 3v4.5M8.5 3.5h7" />
          <circle cx="9" cy="13" r="1" />
          <circle cx="15" cy="13" r="1" />
          <path d="M9 16.5h6" />
        </svg>
      );
    case "file":
      return (
        <svg {...common}>
          <path d="M6 3h8l4 4v14H6V3Z" />
          <path d="M14 3v4h4M9 12h6M9 16h6" />
        </svg>
      );
    case "truck":
      return (
        <svg {...common}>
          <path d="M2.5 6.5h11v10h-11zM13.5 10h4l3 3.2v3.3h-7" />
          <circle cx="6.5" cy="18" r="1.8" />
          <circle cx="17" cy="18" r="1.8" />
        </svg>
      );
    case "calculator":
      return (
        <svg {...common}>
          <rect x="5" y="3" width="14" height="18" rx="2" />
          <rect x="8" y="6.5" width="8" height="3.5" rx="0.6" />
          <path d="M8 13h.01M12 13h.01M16 13h.01M8 17h.01M12 17h.01M16 17h.01" />
        </svg>
      );
    case "phone":
      return (
        <svg {...common}>
          <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
          <path d="M10.5 5h3M11 18.5h2" />
        </svg>
      );
  }
}
