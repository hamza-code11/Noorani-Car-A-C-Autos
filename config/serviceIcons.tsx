// src/config/serviceIcons.tsx
import type { ComponentType, SVGProps } from "react";

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function base(props: IconProps) {
  const { size = 20, className, ...rest } = props;
  return {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "currentColor",
    className,
    "aria-hidden": true as const,
    ...rest,
  };
}

/* ---------- Service Icons (existing) ---------- */
export const SnowflakeIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M11 2h2v3.586l2.293-2.293 1.414 1.414L13 8.414V11h2.586l3.707-3.707 1.414 1.414L18.414 12H22v2h-3.586l2.293 2.293-1.414 1.414L15.586 14H13v2.586l3.707 3.707-1.414 1.414L13 19.414V22h-2v-2.586l-2.293 2.293-1.414-1.414L11 16.586V14H8.414l-3.707 3.707-1.414-1.414L5.586 14H2v-2h3.586L3.293 9.707l1.414-1.414L8.414 12H11V8.414L7.293 4.707l1.414-1.414L11 5.586V2z" />
  </svg>
);

export const CogsIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 110-4 2 2 0 010 4z" />
    <path d="M21 12l-2-1.5.5-2.4-2.2-1.3-1.8 1.7-2.3-.7L12 6l-1.2 1.8-2.3.7-1.8-1.7-2.2 1.3.5 2.4L3 12l2 1.5-.5 2.4 2.2 1.3 1.8-1.7 2.3.7L12 18l1.2-1.8 2.3-.7 1.8 1.7 2.2-1.3-.5-2.4L21 12z" />
  </svg>
);

export const BrakeIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
    <circle cx="12" cy="12" r="5" fill="none" stroke="currentColor" strokeWidth="2" />
    <circle cx="12" cy="12" r="1.5" />
  </svg>
);

export const CatalystIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M3 8h10a3 3 0 110 6H3v-2h10a1 1 0 100-2H3V8zm14-3h2v3h-2V5zm2 5h2v4h-2v-4zm-2 5h2v3h-2v-3z" />
  </svg>
);

export const ScanIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M10 2a8 8 0 015.293 14l5 5-1.414 1.414-5-5A8 8 0 1110 2zm0 2a6 6 0 100 12 6 6 0 000-12z" />
  </svg>
);

export const WrenchIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M21.7 5.3a6 6 0 01-7.4 7.4l-7.6 7.6a2.1 2.1 0 01-3-3l7.6-7.6a6 6 0 017.4-7.4l-3.5 3.5 1.4 1.4 3.5-3.5 1.6 1.6z" />
  </svg>
);

export const OilIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2s6 6.5 6 11a6 6 0 11-12 0c0-4.5 6-11 6-11zm0 16a4 4 0 004-4h-2a2 2 0 01-2 2v2z" />
  </svg>
);

export const SuspensionIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <circle cx="12" cy="4" r="2" />
    <rect x="11" y="6" width="2" height="10" />
    <rect x="7" y="16" width="10" height="2" rx="1" />
    <rect x="9" y="19" width="6" height="2" rx="1" />
  </svg>
);

export const PaintRollerIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M4 4h12v3H4V4zm14 2h2v4h-8v2h-2V8h8V6zM6 11h6v2H6v-2zm0 4h4v5H6v-5z" />
  </svg>
);

export const ShieldIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2l8 3v6c0 5-3.5 9.4-8 11-4.5-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.4V11c0 3.9 2.6 7.4 6 8.8 3.4-1.4 6-4.9 6-8.8V6.4l-6-2.2z" />
  </svg>
);

/* ---------- UI Icons (new, replacing react-icons) ---------- */
export const CheckCircleIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
    <path d="M10.6 13.4L8.8 11.6 7.4 13l3.2 3.2 6-6-1.4-1.4z" />
  </svg>
);

export const ArrowRightIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 4l-1.41 1.41L16.17 11H4v2h12.17l-5.58 5.59L12 20l8-8z" />
  </svg>
);

export const ArrowUpIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M4 12l1.41 1.41L11 7.83V20h2V7.83l5.58 5.59L20 12l-8-8z" />
  </svg>
);

export const CalendarCheckIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10zm-8-4l-2.5-2.5 1.4-1.4L11 13.2l3.7-3.7 1.4 1.4L11 16z" />
  </svg>
);

export const CalendarIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M19 4h-1V2h-2v2H8V2H6v2H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2V6a2 2 0 00-2-2zm0 16H5V10h14v10z" />
  </svg>
);

export const ClockIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="M12 7v5l3 2" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
  </svg>
);

export const UserIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 12a4 4 0 100-8 4 4 0 000 8zm0 2c-4 0-7 2-7 4v2h14v-2c0-2-3-4-7-4z" />
  </svg>
);

export const PhoneIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M6.6 10.8a15.1 15.1 0 006.6 6.6l2.2-2.2a1 1 0 011-.24 11.4 11.4 0 003.6.58 1 1 0 011 1V20a1 1 0 01-1 1A17 17 0 013 4a1 1 0 011-1h3.5a1 1 0 011 1 11.4 11.4 0 00.58 3.6 1 1 0 01-.24 1l-2.2 2.2z" />
  </svg>
);

export const EnvelopeIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M20 4H4a2 2 0 00-2 2v12a2 2 0 002 2h16a2 2 0 002-2V6a2 2 0 00-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
  </svg>
);

export const CarIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M5 11l1.5-4.5h11L19 11h1a1 1 0 011 1v4a1 1 0 01-1 1h-1v1a1 1 0 01-2 0v-1H7v1a1 1 0 01-2 0v-1H4a1 1 0 01-1-1v-4a1 1 0 011-1h1zm2 4a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm10 0a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM7 9h10l-1-3H8L7 9z" />
  </svg>
);

export const BoxIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2L2 7v10l10 5 10-5V7L12 2zm0 2.3l7.5 3.8L12 12 4.5 8.1 12 4.3zM4 9.5l7 3.6V19l-7-3.5V9.5zm9 9.5v-5.9l7-3.6v6L13 19z" />
  </svg>
);

export const HomeIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3L12 3z" />
  </svg>
);

export const StoreIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M4 4h16l1 5a3 3 0 01-3 3v7H6v-7a3 3 0 01-3-3l1-5zm3 8v5h10v-5H7z" />
  </svg>
);

export const TruckIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M3 6h11v9H3V6zm12 2h4l2 3v4h-6V8zM6 17a2 2 0 100 4 2 2 0 000-4zm12 0a2 2 0 100 4 2 2 0 000-4z" />
  </svg>
);

export const ExpandIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M3 3h6v2H5v4H3V3zm12 0h6v6h-2V5h-4V3zM3 15h2v4h4v2H3v-6zm16 0h2v6h-6v-2h4v-4z" />
  </svg>
);

export const CloseIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M18.3 5.7L12 12l6.3 6.3-1.4 1.4L10.6 13.4 4.3 19.7 2.9 18.3 9.2 12 2.9 5.7l1.4-1.4L10.6 10.6l6.3-6.3z" />
  </svg>
);

export const WhatsappIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M17.5 14.4c-.3-.2-1.7-.8-2-.9-.3-.1-.5-.2-.7.2-.2.3-.8 1-1 1.2-.2.2-.4.2-.7.1-.3-.2-1.3-.5-2.4-1.5-.9-.8-1.5-1.8-1.7-2.1-.2-.3 0-.5.1-.6l.5-.6c.2-.2.2-.3.3-.5.1-.2 0-.4 0-.5 0-.2-.7-1.6-.9-2.2-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.5.1-.8.4-.3.3-1 1-1 2.5s1.1 2.9 1.2 3.1c.2.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.6.7.2 1.4.2 1.9.1.6-.1 1.7-.7 2-1.4.2-.7.2-1.2.2-1.4-.1-.1-.3-.2-.6-.3zM12 2a10 10 0 00-8.6 15L2 22l5.2-1.4A10 10 0 1012 2zm0 18a8 8 0 01-4.1-1.1l-.3-.2-3.1.8.8-3-.2-.3A8 8 0 1112 20z" />
  </svg>
);

export const FacebookIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M13 3h4v4h-3c-.6 0-1 .4-1 1v3h4l-.5 4H13v7H9v-7H6v-4h3V8a5 5 0 015-5z" />
  </svg>
);

export const InstagramIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M7 2h10a5 5 0 015 5v10a5 5 0 01-5 5H7a5 5 0 01-5-5V7a5 5 0 015-5zm0 2a3 3 0 00-3 3v10a3 3 0 003 3h10a3 3 0 003-3V7a3 3 0 00-3-3H7zm5 3a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm5-3a1 1 0 110 2 1 1 0 010-2z" />
  </svg>
);

export const YoutubeIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M22 8a3 3 0 00-2-2.8C18 4.7 12 4.7 12 4.7s-6 0-8 .5A3 3 0 002 8a31 31 0 000 8 3 3 0 002 2.8c2 .5 8 .5 8 .5s6 0 8-.5a3 3 0 002-2.8 31 31 0 000-8zM10 15V9l5 3-5 3z" />
  </svg>
);

export const SunIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4 12H2M22 12h-2M5 5l1.5 1.5M17.5 17.5L19 19M19 5l-1.5 1.5M6.5 17.5L5 19" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
  </svg>
);

export const MoonIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 3a9 9 0 109 9 7 7 0 01-9-9z" />
  </svg>
);

export const ShieldAltIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M12 2l8 3v6c0 5-3.5 9.4-8 11-4.5-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.4V11c0 3.9 2.6 7.4 6 8.8 3.4-1.4 6-4.9 6-8.8V6.4l-6-2.2z" />
    <path d="M10.6 13.4L8.8 11.6 7.4 13l3.2 3.2 6-6-1.4-1.4z" />
  </svg>
);

export const BoltIcon: ComponentType<IconProps> = (props) => (
  <svg {...base(props)}>
    <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
  </svg>
);

/* ---------- Map (service icon string → component) ---------- */
export const ServiceIconMap: Record<string, ComponentType<IconProps>> = {
  snowflake: SnowflakeIcon,
  cogs: CogsIcon,
  brake: BrakeIcon,
  catalyst: CatalystIcon,
  scan: ScanIcon,
  wrench: WrenchIcon,
  oil: OilIcon,
  suspension: SuspensionIcon,
  paint: PaintRollerIcon,
  shield: ShieldIcon,
};