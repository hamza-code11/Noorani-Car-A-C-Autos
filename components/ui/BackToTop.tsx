// src/components/ui/BackToTop.tsx
"use client";

import { useEffect, useState } from "react";
import styles from "./BackToTop.module.css";
import { ArrowUpIcon } from "@/config/serviceIcons";

export default function BackToTop() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setVisible(scrollTop > 400);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setProgress(Math.min(100, Math.max(0, pct)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  function scrollToTop() {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  return (
    <button
      type="button"
      className={`${styles.btn} ${visible ? styles.visible : ""}`}
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
    >
      {/* Circular progress ring */}
      <svg className={styles.ring} viewBox="0 0 48 48" aria-hidden="true">
        <circle className={styles.ringTrack} cx="24" cy="24" r="21" />
        <circle
          className={styles.ringBar}
          cx="24"
          cy="24"
          r="21"
          style={{
            strokeDasharray: 132,
            strokeDashoffset: 132 - (132 * progress) / 100,
          }}
        />
      </svg>

      <ArrowUpIcon size={16} className={styles.icon} />
    </button>
  );
}
