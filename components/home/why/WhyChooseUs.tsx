// src/components/home/why/WhyChooseUs.tsx
import {
  WrenchIcon,
  ShieldAltIcon,
  ClockIcon,
  StoreIcon,
  CogsIcon,
  CheckCircleIcon,
} from "@/config/serviceIcons";
import styles from "./WhyChooseUs.module.css";

const REASONS = [
  {
    Icon: WrenchIcon,
    title: "Skilled Technicians",
    desc: "Experienced mechanics who diagnose and repair all car makes with precision.",
  },
  {
    Icon: ShieldAltIcon,
    title: "Genuine Parts",
    desc: "We use genuine and quality parts — no cheap substitutes that fail early.",
  },
  {
    Icon: ClockIcon,
    title: "Fast & Reliable",
    desc: "Quick turnaround without compromising quality. Your car back on the road sooner.",
  },
  {
    Icon: StoreIcon,
    title: "Two Shops",
    desc: "Two convenient locations to serve you — repair, service, and genuine parts under one roof.",
  },
  {
    Icon: CogsIcon,
    title: "Modern Diagnostics",
    desc: "Computerized scanning and modern tools for accurate fault detection.",
  },
  {
    Icon: CheckCircleIcon,
    title: "Honest Work",
    desc: "Transparent pricing and only what your car actually needs — no upselling.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>WHY CHOOSE US</span>
          <h2 className={styles.title}>
            Car Care You Can <span>Trust</span>
          </h2>
          <p className={styles.subtitle}>
            From routine maintenance to complex repairs — we deliver honest,
            reliable service backed by skilled hands and genuine parts.
          </p>
        </div>

        <div className={styles.bento}>
          {REASONS.map(({ Icon, title, desc }, idx) => (
            <article
              key={title}
              className={`${styles.tile} ${
                idx === 0 ? styles.tileLarge : ""
              }`}
            >
              <div className={styles.tileTop}>
                <span className={styles.tileIcon}>
                  <Icon size={24} />
                </span>
                <span className={styles.tileNum}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>

              <div className={styles.tileBody}>
                <h3 className={styles.tileTitle}>{title}</h3>
                <p className={styles.tileDesc}>{desc}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}