// src/components/packages/list/PackagesList.tsx
import styles from "./PackagesList.module.css";
import { PACKAGES } from "@/config/packages";
import PackageCard from "@/components/ui/PackageCard";

export default function PackagesList() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>CHOOSE YOUR PACKAGE</span>
          <h2 className={styles.title}>
            Pre-Bundled <span>Service Deals</span>
          </h2>
          <p className={styles.subtitle}>
            Every package bundles multiple services at one clear price — no
            hidden charges, genuine parts, and expert workmanship.
          </p>
        </div>

        <div className={styles.grid}>
          {PACKAGES.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </div>
    </section>
  );
}
