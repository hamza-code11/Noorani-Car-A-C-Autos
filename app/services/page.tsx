// src/app/services/page.tsx
import type { Metadata } from "next";
import ServicesBanner from "@/components/services/banner/ServicesBanner";
import ServicesList from "@/components/services/list/ServicesList";
import ServicesContact from "@/components/services/contact/ServicesContact";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSchema } from "@/config/schema";

const DESCRIPTION =
  "Complete car care services — A/C repair, engine tuning, brake service, computerized scanning, suspension, dent & paint and more. Home service available.";

export const metadata: Metadata = {
  title: "Services",
  description: DESCRIPTION,
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={getPageSchema({
          type: "CollectionPage",
          path: "/services",
          name: "Services",
          description: DESCRIPTION,
        })}
      />
      <ServicesBanner />
      <ServicesList />
      <ServicesContact />
    </>
  );
}