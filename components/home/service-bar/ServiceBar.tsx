// src/components/home/service-bar/ServiceBar.tsx
import Link from "next/link";
import {
  FaSnowflake,
  FaCogs,
  FaShieldAlt,
  FaSearch,
  FaWrench,
  FaOilCan,
  FaPaintRoller,
  FaWind,
} from "react-icons/fa";
import { GiCarWheel, GiGearStickPattern } from "react-icons/gi";
import styles from "./ServiceBar.module.css";
import { SERVICES } from "@/config/services";

const ICONS: Record<
  string,
  React.ComponentType<{ size?: number; className?: string }>
> = {
  snowflake: FaSnowflake,
  cogs: FaCogs,
  brake: GiCarWheel,
  catalyst: FaWind,
  scan: FaSearch,
  wrench: FaWrench,
  oil: FaOilCan,
  suspension: GiGearStickPattern,
  paint: FaPaintRoller,
  shield: FaShieldAlt,
};

export default function ServiceBar() {
  return (
    <section className={styles.bar} aria-label="Our Services">
      <div className={styles.inner}>
        {SERVICES.map((service) => {
          const Icon = ICONS[service.icon] || FaWrench;
          const label = service.barLabel || service.title;

          return (
            <Link
              key={service.slug}
              href="/services"
              className={styles.item}
            >
              <Icon size={34} className={styles.icon} />
              <span className={styles.label}>
                {label.split("\n").map((line, i) => (
                  <span key={i}>{line}</span>
                ))}
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}