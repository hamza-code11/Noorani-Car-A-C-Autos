// src/components/about/content/AboutContent.tsx
import Link from "next/link";
import { HomeIcon, CheckCircleIcon } from "@/config/serviceIcons";
import styles from "./AboutContent.module.css";
import {
  ABOUT_EYEBROW,
  ABOUT_TITLE,
  ABOUT_PARAGRAPHS,
  ABOUT_CTA,
  DOORSTEP_CARD,
  MISSION_VISION,
  ABOUT_VALUES_EYEBROW,
  ABOUT_VALUES_TITLE,
  ABOUT_VALUES,
} from "@/config/about";

export default function AboutContent() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Story Section */}
        <div className={styles.story}>
          <div className={styles.storyText}>
            <span className={styles.eyebrow}>{ABOUT_EYEBROW}</span>
            <h2 className={styles.title}>
              {ABOUT_TITLE.prefix} <span>{ABOUT_TITLE.highlight}</span>
            </h2>

            <div className={styles.descList}>
              {ABOUT_PARAGRAPHS.map((para, idx) => (
                <p key={idx} className={styles.desc}>
                  {para}
                </p>
              ))}
            </div>

            <Link href={ABOUT_CTA.href} className={styles.btn}>
              {ABOUT_CTA.label} <span aria-hidden="true">→</span>
            </Link>
          </div>

          <div className={styles.storyVisual}>
            <div className={styles.visualCard}>
              <div className={styles.visualTop}>
                <span className={styles.visualBadge}>
                  <HomeIcon size={14} />
                  {DOORSTEP_CARD.badge}
                </span>
                <span className={styles.visualDot} />
              </div>
              <p className={styles.visualTitle}>{DOORSTEP_CARD.title}</p>
              <ul className={styles.visualList}>
                {DOORSTEP_CARD.items.map((item) => (
                  <li key={item}>
                    <CheckCircleIcon size={12} />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className={styles.mvGrid}>
          {MISSION_VISION.map(({ id, label, title, desc, points }) => (
            <article key={id} className={styles.mvCard}>
              <span className={styles.mvLabel}>{label}</span>
              <h3 className={styles.mvTitle}>{title}</h3>
              <p className={styles.mvDesc}>{desc}</p>

              <ul className={styles.mvList}>
                {points.map((point) => (
                  <li key={point}>
                    <CheckCircleIcon size={13} />
                    {point}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        {/* Values Grid */}
        <div className={styles.valuesHead}>
          <span className={styles.eyebrow}>{ABOUT_VALUES_EYEBROW}</span>
          <h2 className={styles.title}>
            {ABOUT_VALUES_TITLE.prefix}{" "}
            <span>{ABOUT_VALUES_TITLE.highlight}</span>
          </h2>
        </div>

        <div className={styles.valuesGrid}>
          {ABOUT_VALUES.map(({ Icon, title, desc }, idx) => (
            <article key={title} className={styles.valueCard}>
              <div className={styles.valueTop}>
                <span className={styles.valueIcon}>
                  <Icon size={22} />
                </span>
                <span className={styles.valueNum}>
                  {String(idx + 1).padStart(2, "0")}
                </span>
              </div>
              <h3 className={styles.valueTitle}>{title}</h3>
              <p className={styles.valueDesc}>{desc}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
