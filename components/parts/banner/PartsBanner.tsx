// src/components/parts/banner/PartsBanner.tsx
import Link from "next/link";
import { WhatsappIcon } from "@/config/serviceIcons";
import { BRAND } from "@/config/brand";
import styles from "./PartsBanner.module.css";

export default function PartsBanner() {
  return (
    <section className={styles.hero}>
      {/* Full background image */}
      <div className={styles.bgImage} aria-hidden="true" />
      <div className={styles.bgOverlay} aria-hidden="true" />

      <div className={styles.heroInner}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>SPARE PARTS</span>
          <h1 className={styles.title}>
            Genuine Parts For <span>Every Car</span>
          </h1>
          <p className={styles.subtitle}>
            We stock genuine and quality aftermarket spare parts for all car
            makes — available at both our shops. Ask for price or availability
            on WhatsApp, or visit us in person.
          </p>

          <div className={styles.heroActions}>
            <a
              href={BRAND.social.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.primaryBtn}
            >
              <WhatsappIcon size={16} />
              Ask on WhatsApp
            </a>
            <Link href="/book-service" className={styles.secondaryBtn}>
              Book a Service
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
