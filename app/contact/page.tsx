// src/app/contact/page.tsx
import type { Metadata } from "next";
import ContactBanner from "@/components/contact/banner/ContactBanner";
import ContactMain from "@/components/contact/main/ContactMain";
import ContactFaq from "@/components/contact/faq/ContactFaq";
import JsonLd from "@/components/seo/JsonLd";
import { getPageSchema } from "@/config/schema";

const DESCRIPTION =
  "Contact Noorani Car A/C & Autos — call, WhatsApp, or visit our shops. Home service available. Quick answers to common questions in our FAQ.";

export const metadata: Metadata = {
  title: "Contact Us",
  description: DESCRIPTION,
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={getPageSchema({
          type: "ContactPage",
          path: "/contact",
          name: "Contact Us",
          description: DESCRIPTION,
        })}
      />
      <ContactBanner />
      <ContactMain />
      <ContactFaq />
    </>
  );
}