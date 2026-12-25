// src/components/layout/footer/Footer.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Footer.module.css";
import { BRAND } from "@/config/brand";
import {
  FacebookIcon,
  InstagramIcon,
  WhatsappIcon,
  YoutubeIcon,
} from "@/config/serviceIcons";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "About Us", href: "/about" },
  { label: "Our Shops", href: "/shops" },
  { label: "Contact", href: "/contact" },
];

const SERVICES = [
  "AC Service & Repair",
  "Engine Tuning",
  "Brake Service",
  "Catalytic Service",
  "Computerized Scanning",
  "Maintenance",
  "Oil Change",
  "Mechanical & Suspension",
  "Dent & Paint",
  "Insurance Claim",
];

const SHOP_LOCATIONS = [
  { label: "Shop 1", address: "Main Road, Your City" },
  { label: "Shop 2", address: "Second Branch, Your City" },
];

const SOCIAL_LINKS = [
  { icon: FacebookIcon, href: BRAND.social.facebook, label: "Facebook" },
  { icon: InstagramIcon, href: BRAND.social.instagram, label: "Instagram" },
  { icon: WhatsappIcon, href: BRAND.social.whatsapp, label: "WhatsApp" },
  { icon: YoutubeIcon, href: BRAND.social.youtube, label: "YouTube" },
];

export default function Footer() {
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const year = new Date().getFullYear();

  // Sync logo with data-theme
  useEffect(() => {
    const getTheme = () =>
      (document.documentElement.getAttribute("data-theme") as
        | "light"
        | "dark") || "light";

    setTheme(getTheme());

    const observer = new MutationObserver(() => setTheme(getTheme()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  const logoSrc = theme === "dark" ? BRAND.logo.dark : BRAND.logo.light;

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Brand Column */}
        <div className={styles.colBrand}>
          <Link href="/" className={styles.logo}>
            <Image
              src={logoSrc}
              alt={BRAND.logo.alt}
              width={200}
              height={64}
              className={styles.logoImg}
            />
          </Link>
          <p className={styles.tagline}>
            Your trusted car A/C &amp; auto repair experts. Two shops, genuine
            parts, and honest service — all under one roof.
          </p>

          {/* Social Links */}
          <div className={styles.socials}>
            {SOCIAL_LINKS.map(({ icon: Icon, href, label }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className={styles.socialBtn}
                aria-label={label}
              >
                <Icon size={16} />
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links */}
        <div className={styles.col}>
          <h2 className={styles.colTitle}>Quick Links</h2>
          <ul className={styles.list}>
            {QUICK_LINKS.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={styles.link}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Services */}
        <div className={styles.col}>
          <h2 className={styles.colTitle}>Our Services</h2>
          <ul className={styles.list}>
            {SERVICES.map((service) => (
              <li key={service}>
                <Link href="/services" className={styles.link}>
                  {service}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div className={styles.col}>
          <h2 className={styles.colTitle}>Get In Touch</h2>
          <ul className={styles.contactList}>
            {SHOP_LOCATIONS.map((shop) => (
              <li key={shop.label}>
                <span className={styles.contactLabel}>{shop.label}</span>
                <span>{shop.address}</span>
              </li>
            ))}
            <li>
              <span className={styles.contactLabel}>Phone</span>
              <a
                href={`tel:${BRAND.phone.replace(/\s/g, "")}`}
                className={styles.link}
              >
                {BRAND.phone}
              </a>
            </li>
            <li>
              <span className={styles.contactLabel}>Email</span>
              <a href={`mailto:${BRAND.email}`} className={styles.link}>
                {BRAND.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className={styles.bottom}>
        <div className={styles.bottomInner}>
          <p>
            © {year} {BRAND.name}. All rights reserved.
          </p>
          <p className={styles.bottomAccent}>Repair • Parts • Service</p>
        </div>
      </div>
    </footer>
  );
}
