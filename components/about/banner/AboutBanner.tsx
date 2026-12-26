// src/components/about/banner/AboutBanner.tsx
import Link from "next/link";
import { HomeIcon } from "@/config/serviceIcons";
import styles from "./AboutBanner.module.css";

export default function AboutBanner() {
  return (
    <section className={styles.hero}>
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>ABOUT US</span>
          <h1 className={styles.title}>
            Your Trusted <span>Auto Service Partner</span>
          </h1>
          <p className={styles.subtitle}>
            Noorani Car A/C &amp; Autos — two shops, genuine parts, and honest
            service. And now, we bring expert car care right to your doorstep
            with our home service.
          </p>

          <div className={styles.heroActions}>
            <Link href="/book-service?mode=home" className={styles.primaryBtn}>
              <HomeIcon size={16} />
              Book Home Service
            </Link>
            <Link href="/parts" className={styles.secondaryBtn}>
              Visit Our Parts
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
