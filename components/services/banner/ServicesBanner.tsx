// src/components/services/banner/ServicesBanner.tsx
import Link from "next/link";
import { CalendarCheckIcon } from "@/config/serviceIcons";
import styles from "./ServicesBanner.module.css";

export default function ServicesBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>OUR SERVICES</span>
          <h1 className={styles.title}>
            Complete Car <span>Care</span>
          </h1>
          <p className={styles.subtitle}>
            From A/C repair and engine tuning to computerized diagnostics,
            suspension work, and dent &amp; paint — we handle every service your
            car needs. Both shop and home service available.
          </p>

          <div className={styles.heroActions}>
            <Link href="/book-service" className={styles.primaryBtn}>
              <CalendarCheckIcon size={16} />
              Book a Service
            </Link>
            <Link href="/parts" className={styles.secondaryBtn}>
              Browse Spare Parts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
