// src/components/services/list/ServicesList.tsx
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ServicesList.module.css";
import { SERVICES } from "@/config/services";
import {
  ServiceIconMap,
  CheckCircleIcon,
  ArrowRightIcon,
  CalendarCheckIcon,
} from "@/config/serviceIcons";

export default function ServicesList() {
  const [activeIndex, setActiveIndex] = useState(0);
  const router = useRouter();

  const active = SERVICES[activeIndex];
  const ActiveIcon = ServiceIconMap[active.icon] || ServiceIconMap.wrench;

  function handleBook() {
    router.push(`/book-service?service=${encodeURIComponent(active.slug)}`);
  }

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.layout}>
          {/* LEFT BOX — Services list */}
          <aside className={styles.sidebarBox}>
            <div className={styles.boxHead}>
              <span className={styles.boxTitle}>All Services</span>
              <span className={styles.boxCount}>
                {String(SERVICES.length).padStart(2, "0")}
              </span>
            </div>

            <div className={styles.tabList}>
              {SERVICES.map((service, idx) => {
                const Icon =
                  ServiceIconMap[service.icon] || ServiceIconMap.wrench;
                const isActive = idx === activeIndex;

                return (
                  <button
                    key={service.slug}
                    type="button"
                    className={`${styles.tab} ${
                      isActive ? styles.tabActive : ""
                    }`}
                    onClick={() => setActiveIndex(idx)}
                  >
                    <span className={styles.tabNum}>
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span className={styles.tabIcon}>
                      <Icon size={18} />
                    </span>
                    <span className={styles.tabLabel}>{service.title}</span>
                    <ArrowRightIcon size={12} className={styles.tabArrow} />
                  </button>
                );
              })}
            </div>
          </aside>

          {/* RIGHT BOX — Detail */}
          <div className={styles.detailBox}>
            <div className={styles.detailHead}>
              <div className={styles.detailIcon}>
                <ActiveIcon size={34} />
              </div>
              <div className={styles.detailHeadText}>
                <span className={styles.detailNum}>
                  Service {String(activeIndex + 1).padStart(2, "0")} /{" "}
                  {SERVICES.length}
                </span>
                <h3 className={styles.detailTitle}>{active.title}</h3>
              </div>
            </div>

            <p className={styles.detailDesc}>{active.detail}</p>

            <div className={styles.detailBlock}>
              <span className={styles.detailLabel}>What&apos;s Included</span>
              <ul className={styles.featureList}>
                {active.features.map((f) => (
                  <li key={f}>
                    <CheckCircleIcon size={14} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className={styles.detailActions}>
              <button
                type="button"
                className={styles.whatsappBtn}
                onClick={handleBook}
              >
                <CalendarCheckIcon size={18} />
                Book Service
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
