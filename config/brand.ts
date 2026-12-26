// src/config/brand.ts
export const BRAND = {
  name: "Noorani Car A/C & Autos",
  shortName: "Noorani",
  highlight: "Car A/C",
  suffix: "& Autos",
  url: "https://nooraniautos.com", // aakhir mein "/" na lagayein
  logo: {
    light: "/logo/dark.png",
    dark: "/logo/light.png",
    alt: "Noorani Car A/C & Autos",
  },
  phone: "+923373267363",
  email: "info@nooraniautos.com",
  social: {
    facebook: "https://www.facebook.com/noorani.car.ac.autos",
    instagram: "https://www.instagram.com/noorani.car.ac.autos/",
    whatsapp: "https://wa.me/923373267363",
    youtube: "https://youtube.com/@yourchannel",
  },
  shop:
    "Shop # 02, Gulshan Luxury Apartments, Block 13-B Gulshan-e-Iqbal, Near Al Mustafa Hospital, Karachi, Pakistan",

  // ---------- Working Hours ----------
  workingHours: {
    summary: "Mon – Sun: 10:00 AM – 10:00 PM (Friday Closed)",
    days: [
      { day: "Monday", open: "10:00 AM", close: "10:00 PM", closed: false },
      { day: "Tuesday", open: "10:00 AM", close: "10:00 PM", closed: false },
      { day: "Wednesday", open: "10:00 AM", close: "10:00 PM", closed: false },
      { day: "Thursday", open: "10:00 AM", close: "10:00 PM", closed: false },
      { day: "Friday", open: "", close: "", closed: true },
      { day: "Saturday", open: "10:00 AM", close: "10:00 PM", closed: false },
      { day: "Sunday", open: "10:00 AM", close: "10:00 PM", closed: false },
    ],
  },
};