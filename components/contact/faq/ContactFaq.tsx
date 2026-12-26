// src/components/contact/faq/ContactFaq.tsx
"use client";

import { useState } from "react";
import { ArrowRightIcon } from "@/config/serviceIcons";
import { FAQS } from "@/config/faq";
import styles from "./ContactFaq.module.css";

export default function ContactFaq() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.head}>
          <span className={styles.eyebrow}>FAQ</span>
          <h2 className={styles.title}>
            Frequently Asked <span>Questions</span>
          </h2>
          <p className={styles.subtitle}>
            Quick answers to the questions we hear most often. Still unsure?
            Reach out on WhatsApp anytime.
          </p>
        </div>

        <div className={styles.list}>
          {FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <article
                key={item.q}
                className={`${styles.item} ${isOpen ? styles.itemOpen : ""}`}
              >
                <button
                  type="button"
                  className={styles.question}
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                >
                  <span className={styles.qNum}>
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className={styles.qText}>{item.q}</span>
                  <ArrowRightIcon
                    size={16}
                    className={`${styles.chevron} ${
                      isOpen ? styles.chevronOpen : ""
                    }`}
                  />
                </button>

                <div className={styles.answerWrap}>
                  <p className={styles.answer}>{item.a}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
