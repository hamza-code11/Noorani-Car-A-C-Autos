// src/components/home/about/About.tsx
import Link from "next/link";
import type { SVGProps } from "react";
import styles from "./About.module.css";

/* ---------- Inline SVG icons ---------- */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({
  size = 18,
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

function ShieldAltIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2l8 3v6c0 5-3.5 9.4-8 11-4.5-1.6-8-6-8-11V5l8-3zm0 2.2L6 6.4V11c0 3.9 2.6 7.4 6 8.8 3.4-1.4 6-4.9 6-8.8V6.4l-6-2.2z" />
      <path d="M10.6 13.4L8.8 11.6 7.4 13l3.2 3.2 6-6-1.4-1.4z" />
    </Svg>
  );
}

function CogsIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 8a4 4 0 100 8 4 4 0 000-8zm0 6a2 2 0 110-4 2 2 0 010 4z" />
      <path d="M21 12l-2-1.5.5-2.4-2.2-1.3-1.8 1.7-2.3-.7L12 6l-1.2 1.8-2.3.7-1.8-1.7-2.2 1.3.5 2.4L3 12l2 1.5-.5 2.4 2.2 1.3 1.8-1.7 2.3.7L12 18l1.2-1.8 2.3-.7 1.8 1.7 2.2-1.3-.5-2.4L21 12z" />
    </Svg>
  );
}

function BoltIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M13 2L4 14h6l-1 8 9-12h-6l1-8z" />
    </Svg>
  );
}

const FEATURES = [
  { Icon: ShieldAltIcon, title: "Skilled", sub: "Technicians" },
  { Icon: CogsIcon, title: "Genuine", sub: "Parts" },
  { Icon: BoltIcon, title: "Fast & Reliable", sub: "Service" },
];

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>ABOUT US</span>

          <h2 className={styles.title}>
            Your Trusted <span>Auto Service Partner</span>
          </h2>

          <div className={styles.desc}>
            <p>
              At Noorani Car A/C &amp; Autos, we believe every vehicle deserves
              the best care. We provide reliable automotive repair, professional
              maintenance, and quality spare parts to keep your vehicle running
              at its best.
            </p>
            <p>
              From A/C repairs and engine tuning to brake services, computerized
              diagnostics, suspension work, and routine maintenance, our
              experienced team is dedicated to delivering dependable solutions
              you can trust.
            </p>
            <p>
              With two convenient locations and a commitment to quality
              workmanship and customer satisfaction, we&apos;re here to make
              your car care experience easier, smoother, and hassle-free.
            </p>
          </div>

          <div className={styles.features}>
            {FEATURES.map(({ Icon, title, sub }) => (
              <div key={title} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <Icon size={18} />
                </span>
                <span className={styles.featureText}>
                  <strong>{title}</strong>
                  <span>{sub}</span>
                </span>
              </div>
            ))}
          </div>

          <Link href="/about" className={styles.btn}>
            Learn More <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
