// src/components/home/about/About.tsx
import Link from "next/link";
import { FaShieldAlt, FaCogs, FaBolt } from "react-icons/fa";
import styles from "./About.module.css";

const FEATURES = [
  { Icon: FaShieldAlt, title: "Skilled", sub: "Technicians" },
  { Icon: FaCogs, title: "Genuine", sub: "Parts" },
  { Icon: FaBolt, title: "Fast & Reliable", sub: "Service" },
];

export default function About() {
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>ABOUT US</span>

          <h2 className={styles.title}>
            Your Trusted <span>Auto Service Partner</span>
          </h2>

          <div className={styles.desc}>
            <p>
              At Noorani Car A/C &amp; Autos, we believe every vehicle deserves
              the best care. We provide reliable automotive repair, professional
              maintenance, and quality spare parts to keep your vehicle running
              at its best.
            </p>
            <p>
              From A/C repairs and engine tuning to brake services, computerized
              diagnostics, suspension work, and routine maintenance, our
              experienced team is dedicated to delivering dependable solutions
              you can trust.
            </p>
            <p>
              With two convenient locations and a commitment to quality
              workmanship and customer satisfaction, we&apos;re here to make
              your car care experience easier, smoother, and hassle-free.
            </p>
          </div>

          <div className={styles.features}>
            {FEATURES.map(({ Icon, title, sub }) => (
              <div key={title} className={styles.feature}>
                <span className={styles.featureIcon}>
                  <Icon size={18} />
                </span>
                <span className={styles.featureText}>
                  <strong>{title}</strong>
                  <span>{sub}</span>
                </span>
              </div>
            ))}
          </div>

          <Link href="/about" className={styles.btn}>
            Learn More <span aria-hidden="true">→</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
