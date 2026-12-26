// src/app/not-found.tsx
import Link from "next/link";
import styles from "./not-found.module.css";

export default function NotFound() {
  return (
    <section className={styles.wrap}>
      <div className={styles.inner}>
        <span className={styles.code}>404</span>

        <h1 className={styles.title}>Page Not Found</h1>

        <p className={styles.desc}>
          The page you&apos;re looking for doesn&apos;t exist or has been
          moved. Let&apos;s get you back on track.
        </p>

        <div className={styles.actions}>
          <Link href="/" className={styles.primaryBtn}>
            Back to Home
          </Link>
          <Link href="/services" className={styles.secondaryBtn}>
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
