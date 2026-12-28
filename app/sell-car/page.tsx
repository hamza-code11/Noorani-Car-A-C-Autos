// src/app/sell-car/page.tsx
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import SellCarForm from "@/components/cars/sell/SellCarForm";

export const metadata: Metadata = {
  title: `Sell Your Car | ${BRAND.name}`,
  description:
    "Sell your car with Noorani Car A/C & Autos — list your vehicle on our website for free. Fill the form and our team will contact you to finalize the listing.",
  alternates: {
    canonical: "/sell-car",
  },
};

export default function SellCarPage() {
  return <SellCarForm />;
}
