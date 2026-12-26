import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/ui/BackToTop";
import SplashScreen from "@/components/ui/SplashScreen";
import { BRAND } from "@/config/brand";

const robotoCondensed = localFont({
  src: [
    { path: "./fonts/RobotoCondensed-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/RobotoCondensed-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/RobotoCondensed-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-noorani",
  display: "swap",
});

const SITE_URL = BRAND.url;
const DESCRIPTION =
  "Car A/C repair, engine tuning, brake service, computerized scanning, dent & paint, insurance claims and genuine auto parts — two shops, one trusted name.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Noorani Car A/C & Autos | Car AC Repair in Karachi",
    template: "%s | Noorani Car A/C & Autos",
  },
  description: DESCRIPTION,
  openGraph: {
    type: "website",
    locale: "en_PK",
    siteName: "Noorani Car A/C & Autos",
    images: ["/logo/light.png"],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/logo/light.png"],
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const websiteSchema = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: BRAND.name,
    description: DESCRIPTION,
    publisher: { "@id": `${SITE_URL}/#business` },
  };

  const businessSchema = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${SITE_URL}/#business`,
    name: BRAND.name,
    image: `${SITE_URL}/logo/light.png`,
    url: SITE_URL,
    telephone: BRAND.phone,
    email: BRAND.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: BRAND.shop,
      addressLocality: "Karachi",
      addressCountry: "PK",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 24.9205,
      longitude: 67.0975,
    },
    openingHoursSpecification: BRAND.workingHours.days
      .filter((d) => !d.closed)
      .map((d) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: d.day,
        opens: "10:00",
        closes: "22:00",
      })),
    sameAs: [
      BRAND.social.facebook,
      BRAND.social.instagram,
      BRAND.social.youtube,
    ].filter(Boolean),
    priceRange: "$$",
    areaServed: "Karachi, Pakistan",
    makesOffer: [
      "AC Service & Repair",
      "Engine Tuning",
      "Brake Service",
      "Computerized Scanning",
      "Dent & Paint",
      "Insurance Claim",
      "Oil Change",
      "Mechanical & Suspension",
      "Spare Parts",
    ].map((name) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name },
    })),
  };

  return (
    <html lang="en" className={robotoCondensed.variable} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var t=localStorage.getItem('theme')||'dark';document.documentElement.setAttribute('data-theme',t);}catch(e){document.documentElement.setAttribute('data-theme','dark');}})();`,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(businessSchema) }}
        />
      </head>
      <body>
        <SplashScreen />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <BackToTop />
      </body>
    </html>
  );
}