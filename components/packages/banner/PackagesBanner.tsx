// src/components/packages/banner/PackagesBanner.tsx
import Link from "next/link";
import { BoxIcon, CalendarCheckIcon } from "@/config/serviceIcons";
import styles from "./PackagesBanner.module.css";

export default function PackagesBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>SERVICE PACKAGES</span>
          <h1 className={styles.title}>
            Bundled <span>Deals</span>
          </h1>
          <p className={styles.subtitle}>
            Get multiple services in one package — save time and money with our
            pre-bundled service deals. Pick a package, book instantly, and
            we&apos;ll take care of the rest.
          </p>

          <div className={styles.heroActions}>
            <Link href="/book-service" className={styles.primaryBtn}>
              <CalendarCheckIcon size={16} />
              Book a Package
            </Link>
            <Link href="/services" className={styles.secondaryBtn}>
              Browse All Services
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
