type IconProps = { size?: number; className?: string };

const base = ({ size = 20, className }: IconProps) => ({
  width: size,
  height: size,
  className,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
});

export function CarWheelIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="1.5" />
      <path d="M12 6v4.5M17.7 10.1l-4.3 1.4M15.5 16.9l-2.6-3.7M8.5 16.9l2.6-3.7M6.3 10.1l4.3 1.4" />
    </svg>
  );
}

export function GearStickIcon(props: IconProps) {
  return (
    <svg {...base(props)}>
      <circle cx="5" cy="5" r="2" />
      <circle cx="12" cy="5" r="2" />
      <circle cx="19" cy="5" r="2" />
      <circle cx="5" cy="19" r="2" />
      <circle cx="12" cy="19" r="2" />
      <path d="M5 7v10M12 7v10M19 7v5H5" />
    </svg>
  );
}
