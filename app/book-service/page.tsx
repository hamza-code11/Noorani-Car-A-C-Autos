// src/app/book-service/page.tsx
import type { Metadata } from "next";
import BookingForm from "@/components/home/booking/BookingForm";
import { BRAND } from "@/config/brand";
import styles from "./BookService.module.css";

export const metadata: Metadata = {
  title: `Book a Service | ${BRAND.name}`,
  description:
    "Book your car service online — fill the form and send your request on WhatsApp. Our team will contact you directly.",
};

export default function BookServicePage() {
  return (
    <div className={styles.page}>
      <BookingForm />
    </div>
  );
}
