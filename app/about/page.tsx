import type { Metadata } from "next";
import AboutBanner from "@/components/about/banner/AboutBanner";
import AboutContent from "@/components/about/content/AboutContent";
import AboutContact from "@/components/about/contact/AboutContact";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSchema } from "@/config/schema";

const DESCRIPTION =
  "Noorani Car A/C & Autos — your trusted auto service partner. Two shops, genuine parts, home service available, and honest workmanship across all car makes.";

export const metadata: Metadata = {
  title: "About Us",
  description: DESCRIPTION,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={getPageSchema({
          type: "AboutPage",
          path: "/about",
          name: "About Us",
          description: DESCRIPTION,
        })}
      />
      <AboutBanner />
      <AboutContent />
      <AboutContact />
    </>
  );
}