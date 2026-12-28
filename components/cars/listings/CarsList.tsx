// src/components/cars/listings/CarsList.tsx
import Link from "next/link";
import CarCard from "./CarCard";
import styles from "./CarsList.module.css";
import { CARS } from "@/config/cars";

export default function CarsList() {
  return (
    <section id="listings" className={styles.section}>
      <div className={styles.container}>
        {/* HEAD — Left: heading, Right: Sell Your Car button */}
        <div className={styles.head}>
          <div className={styles.headText}>
            <span className={styles.eyebrow}>AVAILABLE LISTINGS</span>
            <h2 className={styles.title}>
              Available <span>Cars</span>
            </h2>
            <p className={styles.subtitle}>
              Browse our current listings. Interested in any car? Tap WhatsApp
              or Call for instant contact.
            </p>
          </div>

          <Link href="/sell-car" className={styles.sellBtn}>
            Sell Your Car
          </Link>
        </div>

        <div className={styles.grid}>
          {CARS.map((car) => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      </div>
    </section>
  );
}
