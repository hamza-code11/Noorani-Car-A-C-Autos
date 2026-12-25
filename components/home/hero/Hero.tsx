// src/components/home/hero/Hero.tsx
"use client";

import Link from "next/link";
import {
  FaWrench,
  FaShieldAlt,
  FaClock,
} from "react-icons/fa";
import styles from "./Hero.module.css";

const TRUST = [
  { Icon: FaWrench, title: "Professional", sub: "Mechanics" },
  { Icon: FaShieldAlt, title: "Genuine", sub: "Spare Parts" },
  { Icon: FaClock, title: "Fast & Reliable", sub: "Service" },
];

export default function Hero() {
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
