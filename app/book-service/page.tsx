// src/app/book-service/page.tsx
import type { Metadata } from "next";
import BookingForm from "@/components/home/booking/BookingForm";
import { BRAND } from "@/config/brand";
import { Suspense } from "react";

export const metadata: Metadata = {
  title: `Book a Service | ${BRAND.name}`,
  description:
    "Book your car service online — fill the form and send your request on WhatsApp. Our team will contact you directly.",
  alternates: { canonical: "/book-service" },
  };

export default function BookServicePage() {
  return (
    <Suspense fallback={<div style={{ minHeight: "60vh" }} />}>
      <BookingForm />
    </Suspense>
  );
}
