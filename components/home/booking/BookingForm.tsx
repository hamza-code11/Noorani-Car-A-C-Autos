// src/components/home/booking/BookingForm.tsx
import { Suspense } from "react";
import { FaCheckCircle, FaHome, FaClock } from "react-icons/fa";
import styles from "./BookingForm.module.css";
import ServiceRequestForm from "@/components/ui/ServiceRequestForm";

const HIGHLIGHTS = [
  { Icon: FaClock, text: "Quick response on WhatsApp" },
  { Icon: FaHome, text: "Home service available on request" },
  { Icon: FaCheckCircle, text: "All car makes & models" },
];

export default function BookingForm() {
  return (
    <section id="booking-form" className={styles.section}>
      <div className={styles.container}>
        <div className={styles.layout}>
          {/* LEFT CONTENT */}
          <div className={styles.info}>
            <span className={styles.eyebrow}>BOOK A SERVICE</span>
            <h2 className={styles.title}>
              Book Your Car <span>Service</span>
            </h2>

            <p className={styles.desc}>
              Whether it&apos;s routine maintenance, A/C repair, or a full
              diagnostic check — our team is ready to help. We serve customers
              at both our shops and also offer home service on request for
              select jobs.
            </p>

            <p className={styles.desc}>
              Fill out the form and send us your request. Once submitted, our
              team will contact you directly to confirm the appointment and
              discuss details.
            </p>

            <ul className={styles.points}>
              {HIGHLIGHTS.map(({ Icon, text }) => (
                <li key={text}>
                  <span className={styles.pointIcon}>
                    <Icon size={14} />
                  </span>
                  {text}
                </li>
              ))}
            </ul>

            <div className={styles.notice}>
              <FaCheckCircle size={16} />
              <span>
                After you send your request, our team will contact you
                directly.
              </span>
            </div>
          </div>

          {/* RIGHT FORM — wrapped in Suspense for useSearchParams */}
          <Suspense fallback={<div style={{ minHeight: 400 }} />}>
            <ServiceRequestForm />
          </Suspense>
        </div>
      </div>
    </section>
  );
}