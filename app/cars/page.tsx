// src/app/cars/page.tsx
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import BrandsRow from "@/components/cars/brands/BrandsRow";
import CarsList from "@/components/cars/listings/CarsList";
import SellCarForm from "@/components/cars/sell/SellCarForm";

export const metadata: Metadata = {
  title: `Cars | ${BRAND.name}`,
  description:
    "Buy and sell cars with Noorani Car A/C & Autos. Browse available listings, inquire directly on WhatsApp, or list your own car for free on our website.",
  alternates: {
    canonical: "/cars",
  },
};

export default function CarsPage() {
  return (
    <>
      <BrandsRow />
      <CarsList />
    </>
  );
}
