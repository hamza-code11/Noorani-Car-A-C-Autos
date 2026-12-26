// src/components/layout/topbar/TopBar.tsx
import {
  HomeIcon,
  SnowflakeIcon,
  CogsIcon,
  PhoneIcon,
  WhatsappIcon,
} from "@/config/serviceIcons";
import { BRAND } from "@/config/brand";
import styles from "./TopBar.module.css";

const MESSAGES = [
  {
    Icon: HomeIcon,
    text: "Home Service Available — We Repair Your Car At Your Doorstep",
    highlight: true,
  },
  {
    Icon: SnowflakeIcon,
    text: "Specialists in A/C Repair, Engine Tuning & Brake Service",
  },
  {
    Icon: CogsIcon,
    text: "Computerized Scanning & Genuine Spare Parts",
  },
];

export default function TopBar() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <div className={styles.topbar}>
      <div className={styles.marquee}>
        <div className={styles.track}>
          {[...MESSAGES, ...MESSAGES].map(({ Icon, text, highlight }, idx) => (
            <span
              key={idx}
              className={`${styles.item} ${highlight ? styles.itemHighlight : ""}`}
            >
              <span className={styles.icon}>
                <Icon size={13} />
              </span>
              <span className={styles.text}>{text}</span>
              <span className={styles.dot} aria-hidden="true">
                •
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Right side quick contacts */}
      <div className={styles.contacts}>
        <a
          href={telHref}
          className={styles.contactLink}
          aria-label={`Call ${BRAND.phone}`}
        >
          <PhoneIcon size={12} />
          <span>{BRAND.phone}</span>
        </a>
        <span className={styles.divider} aria-hidden="true" />
        <a
          href={BRAND.social.whatsapp}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.contactLink}
          aria-label="WhatsApp Us"
        >
          <WhatsappIcon size={12} />
          <span>WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
