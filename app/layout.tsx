import localFont from "next/font/local";
import "./globals.css";
import Navbar from "@/components/layout/navbar/Navbar";
import Footer from "@/components/layout/footer/Footer";
import BackToTop from "@/components/ui/BackToTop";
import SplashScreen from "@/components/ui/SplashScreen";

const robotoCondensed = localFont({
  src: [
    { path: "./fonts/RobotoCondensed-Regular.ttf", weight: "400", style: "normal" },
    { path: "./fonts/RobotoCondensed-Bold.ttf", weight: "700", style: "normal" },
    { path: "./fonts/RobotoCondensed-ExtraBold.ttf", weight: "800", style: "normal" },
  ],
  variable: "--font-noorani",
  display: "swap",
});

export const metadata = {
  title: "Noorani Car A/C & Autos",
  description:
    "Car A/C repair, engine tuning, brake service, computerized scanning, dent & paint, insurance claims and genuine auto parts — two shops, one trusted name.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={robotoCondensed.variable}
      suppressHydrationWarning
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
      (function() {
        try {
          var theme = localStorage.getItem('theme') || 'dark';
          document.documentElement.setAttribute('data-theme', theme);
        } catch (e) {
          document.documentElement.setAttribute('data-theme', 'dark');
        }
      })();
    `,
          }}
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


