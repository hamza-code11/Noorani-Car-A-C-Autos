// src/components/home/hero/Hero.tsx
import { preload } from "react-dom";
import Link from "next/link";
import type { SVGProps } from "react";
import styles from "./Hero.module.css";

/* ---------- Inline SVG icons ---------- */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({
  size = 20,
  children,
  ...rest
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

function WrenchIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M21.7 5.3a6 6 0 01-7.4 7.4l-7.6 7.6a2.1 2.1 0 01-3-3l7.6-7.6a6 6 0 017.4-7.4l-3.5 3.5 1.4 1.4 3.5-3.5 1.6 1.6z" />
    </Svg>
  );
}

function ShieldAltIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2l8 3v6c0 5-3.5 9.4-8 11-4.5-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.4V11c0 3.9 2.6 7.4 6 8.8 3.4-1.4 6-4.9 6-8.8V6.4l-6-2.2z" />
      <path d="M10.6 13.4L8.8 11.6 7.4 13l3.2 3.2 6-6-1.4-1.4z" />
    </Svg>
  );
}

function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 7v5l3 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

const TRUST = [
  { Icon: WrenchIcon, title: "Professional", sub: "Mechanics" },
  { Icon: ShieldAltIcon, title: "Genuine", sub: "Spare Parts" },
  { Icon: ClockIcon, title: "Fast & Reliable", sub: "Service" },
];

export default function Hero() {
  preload("/hero/01.webp", { as: "image", fetchPriority: "high" });

  return (
    <section className={styles.hero}>
      <div className={styles.stage}>
        {/* Background image */}
        <div className={styles.bgImage} aria-hidden="true" />
        <div className={styles.bgOverlay} aria-hidden="true" />

        <div className={styles.container}>
          <div className={styles.content}>
            <p className={styles.eyebrow}>
              YOUR TRUSTED AUTO SERVICE CENTER
              <span className={styles.eyebrowLine} />
            </p>

            <h1 className={styles.title}>
              CAR REPAIR &amp;
              <span>MAINTENANCE</span>
            </h1>

            <p className={styles.tagline}>
              Expert Service. Genuine Parts.
              <br />
              Complete Care.
            </p>

            <ul className={styles.trust}>
              {TRUST.map(({ Icon, title, sub }) => (
                <li key={title} className={styles.trustItem}>
                  <span className={styles.trustIcon}>
                    <Icon size={20} />
                  </span>
                  <span className={styles.trustText}>
                    <strong>{title}</strong>
                    <span>{sub}</span>
                  </span>
                </li>
              ))}
            </ul>

            <div className={styles.actions}>
              <Link href="/book-service" className={styles.primaryBtn}>
                Book Service <span aria-hidden="true">→</span>
              </Link>
              <Link href="/services" className={styles.secondaryBtn}>
                Explore Services <span aria-hidden="true">▷</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}