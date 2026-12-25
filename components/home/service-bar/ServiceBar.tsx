// src/components/home/service-bar/ServiceBar.tsx
import styles from "./ServiceBar.module.css";
import { SERVICES } from "@/config/services";
import { ServiceIconMap } from "@/config/serviceIcons";

export default function ServiceBar() {
  return (
    <section className={styles.bar} aria-label="Our Services">
      <div className={styles.inner}>
        {SERVICES.map((service) => {
          const Icon = ServiceIconMap[service.icon] || ServiceIconMap.wrench;
          const label = service.barLabel || service.title;

          return (
            <div key={service.slug} className={styles.item}>
              <Icon size={34} className={styles.icon} />
              <span className={styles.label}>
                {label.split("\n").map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}