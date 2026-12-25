// src/app/parts/page.tsx
import type { Metadata } from "next";
import { BRAND } from "@/config/brand";
import PartsBanner from "@/components/parts/banner/PartsBanner";
import PartsList from "@/components/parts/list/PartsList";
import PartsContact from "@/components/parts/contact/PartsContact";

export const metadata: Metadata = {
  title: `Spare Parts | ${BRAND.name}`,
  description:
    "Genuine and quality auto spare parts for all car makes — A/C parts, engine parts, brake pads, oils, filters, batteries and more. Available at both our shops.",
};

export default function PartsPage() {
  return (
    <>
      <PartsBanner />
      <PartsList />
      <PartsContact />
    </>
  );
}