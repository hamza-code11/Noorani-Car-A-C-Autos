// src/components/home/packages/Packages.tsx
import styles from "./Packages.module.css";
import { PACKAGES } from "@/config/packages";
import PackageCard from "@/components/ui/PackageCard";

export default function Packages() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>SERVICE PACKAGES</span>
          <h2 className={styles.title}>
            Bundled <span>Deals</span>
          </h2>
          <p className={styles.subtitle}>
            Get multiple services in one package — save time and money with our
            pre-bundled service deals.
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
