// src/components/ui/SplashScreen.tsx
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import styles from "./SplashScreen.module.css";
import { BRAND } from "@/config/brand";

export default function SplashScreen() {
  const [hide, setHide] = useState(false);
  const [removed, setRemoved] = useState(false);

  // Auto hide splash after intro (lock scroll while visible)
  useEffect(() => {
    document.body.style.overflow = "hidden";

    const hideTimer = setTimeout(() => setHide(true), 1800);
    const removeTimer = setTimeout(() => {
      setRemoved(true);
      document.body.style.overflow = "";
    }, 2400);

    return () => {
      clearTimeout(hideTimer);
      clearTimeout(removeTimer);
      document.body.style.overflow = "";
    };
  }, []);

  if (removed) return null;

  return (
    <div
      className={`${styles.splash} ${hide ? styles.splashHide : ""}`}
      aria-hidden="true"
    >
      <span className={styles.glow} aria-hidden="true" />

      <div className={styles.inner}>
        <div className={styles.logoWrap}>
          {/* Light mode logo */}
          <Image
            src={BRAND.logo.light}
            alt={BRAND.logo.alt}
            width={320}
            height={102}
            className={`${styles.logo} ${styles.logoLight}`}
            priority
          />
          {/* Dark mode logo */}
          <Image
            src={BRAND.logo.dark}
            alt={BRAND.logo.alt}
            width={320}
            height={102}
            className={`${styles.logo} ${styles.logoDark}`}
            priority
          />
        </div>

        <span className={styles.tagline}>
          Car Repair • A/C • Genuine Parts
        </span>

        <div className={styles.loaderTrack}>
          <span className={styles.loaderBar} />
        </div>
      </div>
    </div>
  );
}
