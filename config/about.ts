// src/config/about.ts
import type { ComponentType, SVGProps } from "react";
import {
  HomeIcon,
  WrenchIcon,
  ShieldAltIcon,
  ClockIcon,
  StoreIcon,
  CogsIcon,
} from "@/config/serviceIcons";

type IconType = ComponentType<SVGProps<SVGSVGElement> & { size?: number }>;

export const ABOUT_EYEBROW = "OUR STORY";

export const ABOUT_TITLE = {
  prefix: "Car Care That",
  highlight: "Comes To You",
};

export const ABOUT_PARAGRAPHS = [
  "At Noorani Car A/C & Autos, we believe every vehicle deserves the best care. Since day one, we've been providing reliable automotive repair, professional maintenance, and quality spare parts — from our shops and, now, right at your doorstep. Our goal has always been simple: honest work, genuine parts, and service you can trust.",
  "Our home service means you don't have to leave your car parked at a workshop for days. Whether it's an A/C issue, engine tuning, brake problem, or a routine oil change — our technicians come to you, diagnose the issue on the spot, and fix it with the same level of care you'd expect at our shop.",
  "With two convenient shop locations and a full range of services — from computerized scanning and suspension work to dent & paint and insurance claim support — we're equipped to handle every car make and model. Our team combines years of hands-on experience with modern diagnostic tools to get the job done right the first time.",
  "Every job we do is backed by transparent pricing, honest recommendations, and a genuine commitment to your satisfaction. That's our promise — genuine service, wherever you are.",
];

export const ABOUT_CTA = {
  label: "Book Home Service",
  href: "/book-service?mode=home",
};

export const DOORSTEP_CARD = {
  badge: "DOORSTEP SERVICE",
  title: "Your Car. Our Team. At Your Door.",
  items: [
    "A/C Repair & Service",
    "Engine Tuning",
    "Brake Service",
    "Oil Change",
    "Computerized Scanning",
    "Dent & Paint",
    "Battery & Electrical",
    "General Maintenance",
  ],
};

export const MISSION_VISION = [
  {
    id: "mission",
    label: "OUR MISSION",
    title: "Keep Every Car Running At Its Best",
    desc: "To deliver honest, reliable, and professional car repair services — whether at our shops or at your doorstep — using genuine parts and modern diagnostics. We aim to make car care simple, transparent, and stress-free for every customer.",
    points: [
      "Honest recommendations, no upselling",
      "Genuine parts and quality workmanship",
      "Doorstep service for your convenience",
    ],
  },
  {
    id: "vision",
    label: "OUR VISION",
    title: "The Most Trusted Car Care Name",
    desc: "To become the most trusted automotive service and spare parts brand in the region — known for quality, transparency, and customer-first service. We strive to set new standards in car care by combining skilled hands with modern tools.",
    points: [
      "Trusted by every car owner we serve",
      "Modern tools, skilled technicians",
      "Service that comes to you",
    ],
  },
];

export const ABOUT_VALUES_EYEBROW = "WHY CHOOSE US";

export const ABOUT_VALUES_TITLE = {
  prefix: "What Makes Us",
  highlight: "Different",
};

export type AboutValue = {
  Icon: IconType;
  title: string;
  desc: string;
};

export const ABOUT_VALUES: AboutValue[] = [
  {
    Icon: HomeIcon,
    title: "Home Service",
    desc: "We repair your car at your doorstep — save time and avoid the hassle of leaving home. Our team brings the workshop to you.",
  },
  {
    Icon: ShieldAltIcon,
    title: "Genuine Parts",
    desc: "Only genuine and quality parts — no cheap substitutes that fail early. We stand behind every part we install.",
  },
  {
    Icon: WrenchIcon,
    title: "Skilled Technicians",
    desc: "Experienced mechanics with years of hands-on experience across all car makes — from routine maintenance to complex repairs.",
  },
  {
    Icon: StoreIcon,
    title: "Two Shops",
    desc: "Two convenient locations for in-shop service, spare parts, and in-person consultation. Visit whichever is closer to you.",
  },
  {
    Icon: CogsIcon,
    title: "Modern Diagnostics",
    desc: "Computerized scanning and modern tools for accurate fault detection — you only pay for what's actually needed.",
  },
  {
    Icon: ClockIcon,
    title: "Fast Turnaround",
    desc: "Quick, reliable service without compromising quality — your car back on the road sooner.",
  },
];
