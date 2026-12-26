// src/components/contact/main/ContactMain.tsx
import {
  PhoneIcon,
  EnvelopeIcon,
  ClockIcon,
  StoreIcon,
} from "@/config/serviceIcons";
import { BRAND } from "@/config/brand";
import ContactForm from "@/components/ui/ContactForm";
import styles from "./ContactMain.module.css";

export default function ContactMain() {
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* TOP — Heading + description stacked */}
        <div className={styles.head}>
          <span className={styles.eyebrow}>CONTACT DETAILS</span>
          <h2 className={styles.title}>
            Reach Us <span>Directly</span>
          </h2>
          <p className={styles.desc}>
            Have a question or want to book a service? Call, email, or visit
            our shop — or fill out the form on the right and we&apos;ll get
            back to you on WhatsApp.
          </p>
        </div>

        {/* BOTTOM — Left info + Right form */}
        <div className={styles.layout}>
          {/* LEFT — Contact info + Hours + Shop */}
          <div className={styles.infoCol}>
            <ul className={styles.infoList}>
              <li className={styles.infoItem}>
                <a href={telHref} className={styles.infoRow}>
                  <span className={styles.infoIcon}>
                    <PhoneIcon size={18} />
                  </span>
                  <span className={styles.infoText}>
                    <strong>Call Us</strong>
                    <span>{BRAND.phone}</span>
                  </span>
                </a>
              </li>

              <li className={styles.infoItem}>
                <a href={`mailto:${BRAND.email}`} className={styles.infoRow}>
                  <span className={styles.infoIcon}>
                    <EnvelopeIcon size={18} />
                  </span>
                  <span className={styles.infoText}>
                    <strong>Email</strong>
                    <span>{BRAND.email}</span>
                  </span>
                </a>
              </li>

              <li className={styles.infoItem}>
                <div className={styles.infoRow}>
                  <span className={styles.infoIcon}>
                    <StoreIcon size={18} />
                  </span>
                  <span className={styles.infoText}>
                    <strong>Our Shop</strong>
                    <span>{BRAND.shop}</span>
                  </span>
                </div>
              </li>
            </ul>

            {/* Weekly Schedule */}
            <div className={styles.hoursBlock}>
              <span className={styles.hoursLabel}>
                <ClockIcon size={14} />
                Working Hours
              </span>
              <div className={styles.hoursTable}>
                {BRAND.workingHours.days.map((d) => (
                  <div
                    key={d.day}
                    className={`${styles.hoursRow} ${
                      d.closed ? styles.hoursClosed : ""
                    }`}
                  >
                    <span className={styles.hoursDay}>{d.day}</span>
                    <span className={styles.hoursTime}>
                      {d.closed ? "Closed" : `${d.open} – ${d.close}`}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* RIGHT — Contact Form */}
          <div className={styles.rightCol}>
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
