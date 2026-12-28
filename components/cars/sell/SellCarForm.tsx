// src/components/cars/sell/SellCarForm.tsx
import CarListingForm from "./CarListingForm";
import styles from "./SellCarForm.module.css";

export default function SellCarForm() {
  return (
    <section id="sell-car" className={styles.section}>
      <div className={styles.container}>
        {/* Top center heading — OUTSIDE form */}
        <div className={styles.head}>
          <span className={styles.eyebrow}>SELL YOUR CAR</span>
          <h2 className={styles.title}>List Your Car With Us</h2>
          <p className={styles.desc}>
            Fill the form below and send us your car details on WhatsApp. Our
            team will review your listing and contact you to finalize it.
          </p>
        </div>

        {/* Form */}
        <CarListingForm />
      </div>
    </section>
  );
}