// src/components/layout/navbar/Navbar.tsx
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import styles from "./Navbar.module.css";
import ThemeToggle from "@/components/ThemeToggle";
import TopBar from "@/components/layout/topbar/TopBar";
import { BRAND } from "@/config/brand";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Parts", href: "/parts" },
  { label: "Packages", href: "/packages" },
  { label: "Contact", href: "/contact" },
  { label: "Car Buy & Sell", href: "/cars" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">("light");
  const [scrollProgress, setScrollProgress] = useState(0);

  // Sync theme with data-theme attribute (ThemeToggle changes it)
  useEffect(() => {
    const getTheme = () =>
      (document.documentElement.getAttribute("data-theme") as
        | "light"
        | "dark") || "light";

    setTheme(getTheme());

    const observer = new MutationObserver(() => {
      setTheme(getTheme());
    });

    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["data-theme"],
    });

    return () => observer.disconnect();
  }, []);

  // Scroll shadow + scroll progress bar
  useEffect(() => {
    const onScroll = () => {
      const scrollTop = window.scrollY;
      setScrolled(scrollTop > 10);

      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(Math.min(100, Math.max(0, progress)));
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  const logoSrc = theme === "dark" ? BRAND.logo.dark : BRAND.logo.light;

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
      <TopBar />
      <div className={styles.container}>
        {/* Logo */}
        <Link href="/" className={styles.logo} onClick={closeMenu}>
          <Image
            src={logoSrc}
            alt={BRAND.logo.alt}
            width={170}
            height={54}
            className={styles.logoImg}
            priority
          />
        </Link>

        {/* Desktop Nav */}
        <nav className={styles.nav}>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={styles.navLink}>
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Actions */}
        <div className={styles.actions}>
          <ThemeToggle />

          <Link href="book-service" className={styles.ctaBtn}>
            BOOK A SERVICE
          </Link>

          {/* Mobile Hamburger */}
          <button
            type="button"
            className={`${styles.burger} ${menuOpen ? styles.burgerOpen : ""}`}
            onClick={() => setMenuOpen((v) => !v)}
            aria-label="Toggle menu"
            aria-expanded={menuOpen}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Scroll Progress Bar */}
      <div className={styles.progressTrack} aria-hidden="true">
        <span
          className={styles.progressBar}
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      {/* Mobile Menu */}
      <div
        className={`${styles.mobileMenu} ${
          menuOpen ? styles.mobileMenuOpen : ""
        }`}
      >
        <nav className={styles.mobileNav}>
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={styles.mobileLink}
              onClick={closeMenu}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="book-service"
            className={styles.mobileCta}
            onClick={closeMenu}
          >
            BOOK A SERVICE
          </Link>
        </nav>
      </div>
    </header>
  );
}
