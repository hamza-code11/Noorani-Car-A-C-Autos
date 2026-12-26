// src/app/parts/page.tsx
import type { Metadata } from "next";
import PartsBanner from "@/components/parts/banner/PartsBanner";
import PartsList from "@/components/parts/list/PartsList";
import PartsContact from "@/components/parts/contact/PartsContact";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSchema } from "@/config/schema";

const DESCRIPTION =
  "Genuine and quality auto spare parts for all car makes — A/C parts, engine parts, brake pads, oils, filters, batteries and more. Available at both our shops.";

export const metadata: Metadata = {
  title: "Spare Parts",
  description: DESCRIPTION,
  alternates: { canonical: "/parts" },
};

export default function PartsPage() {
  return (
    <>
      <JsonLd
        data={getPageSchema({
          type: "CollectionPage",
          path: "/parts",
          name: "Spare Parts",
          description: DESCRIPTION,
        })}
      />
      <PartsBanner />
      <PartsList />
      <PartsContact />
    </>
  );
}