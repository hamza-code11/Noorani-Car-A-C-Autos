// src/app/packages/page.tsx
import type { Metadata } from "next";
import PackagesBanner from "@/components/packages/banner/PackagesBanner";
import PackagesList from "@/components/packages/list/PackagesList";
import PackagesContact from "@/components/packages/contact/PackagesContact";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSchema } from "@/config/schema";

const DESCRIPTION =
  "Bundled car service packages — save time and money with our pre-bundled deals. Genuine parts, expert workmanship, honest pricing.";

export const metadata: Metadata = {
  title: "Service Packages",
  description: DESCRIPTION,
  alternates: { canonical: "/packages" },
};

export default function PackagesPage() {
  return (
    <>
      <JsonLd
        data={getPageSchema({
          type: "CollectionPage",
          path: "/packages",
          name: "Service Packages",
          description: DESCRIPTION,
        })}
      />
      <PackagesBanner />
      <PackagesList />
      <PackagesContact />
    </>
  );
}
