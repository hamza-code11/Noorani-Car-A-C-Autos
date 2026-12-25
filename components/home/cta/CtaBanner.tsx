// src/components/home/cta/CtaBanner.tsx
import Link from "next/link";
import styles from "./CtaBanner.module.css";
import { BRAND } from "@/config/brand";

export default function CtaBanner() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.box}>
          <h2 className={styles.title}>
            Car Needs Repair? <span className={styles.accent}>We&apos;re Here.</span>
          </h2>
          <p className={styles.desc}>
            Book your appointment today — or visit any of our two shops for
            trusted car repair, servicing, and genuine parts.
          </p>
          <div className={styles.actions}>
            <Link href="/contact" className={styles.primaryBtn}>
              Book An Appointment
            </Link>
            <a
              href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
              className={styles.secondaryBtn}
            >
              Call {BRAND.phone}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
