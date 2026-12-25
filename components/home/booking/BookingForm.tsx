// src/components/home/booking/BookingForm.tsx
import { Suspense } from "react";
import type { SVGProps } from "react";
import styles from "./BookingForm.module.css";
import ServiceRequestForm from "@/components/ui/ServiceRequestForm";

/* ---------- Inline SVG icons ---------- */
type IconProps = SVGProps<SVGSVGElement> & { size?: number };

function Svg({
  size = 16,
  children,
  ...rest
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

function CheckCircleIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16z" />
      <path d="M10.6 13.4L8.8 11.6 7.4 13l3.2 3.2 6-6-1.4-1.4z" />
    </Svg>
  );
}

function HomeIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <path d="M12 3L2 12h3v9h6v-6h2v6h6v-9h3L12 3z" />
    </Svg>
  );
}

function ClockIcon(props: IconProps) {
  return (
    <Svg {...props}>
      <circle
        cx="12"
        cy="12"
        r="9"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
      />
      <path
        d="M12 7v5l3 2"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </Svg>
  );
}

const HIGHLIGHTS = [
  { Icon: ClockIcon, text: "Quick response on WhatsApp" },
  { Icon: HomeIcon, text: "Home service available on request" },
  { Icon: CheckCircleIcon, text: "All car makes & models" },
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
              <CheckCircleIcon size={16} />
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