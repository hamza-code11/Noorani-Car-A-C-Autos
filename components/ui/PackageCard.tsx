// src/components/ui/PackageCard.tsx
"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import {
  CheckCircleIcon,
  CloseIcon,
  ExpandIcon,
} from "@/config/serviceIcons";
import styles from "./PackageCard.module.css";

export type ServicePackage = {
  id: string;
  name: string;
  image: string;
  price: string;
  desc: string;
  includes: string[];
};

type PackageCardProps = {
  pkg: ServicePackage;
};

export default function PackageCard({ pkg }: PackageCardProps) {
  const [open, setOpen] = useState(false);
  const router = useRouter();

  // Close on Escape + lock body scroll when open
  useEffect(() => {
    if (!open) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  function handleBook() {
    // Book-service page par package id ke saath navigate
    router.push(`/book-service?package=${encodeURIComponent(pkg.id)}`);
  }

  return (
    <>
      <article className={styles.card}>
        <button
          type="button"
          className={styles.imageWrap}
          onClick={() => setOpen(true)}
          aria-label={`View ${pkg.name} image`}
        >
          <Image
            src={pkg.image}
            alt={pkg.name}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className={styles.image}
          />
          <span className={styles.expandIcon} aria-hidden="true">
            <ExpandIcon size={13} />
          </span>
        </button>

        <div className={styles.body}>
          <h3 className={styles.cardTitle}>{pkg.name}</h3>
          <p className={styles.cardDesc}>{pkg.desc}</p>

          <ul className={styles.list}>
            {pkg.includes.map((item) => (
              <li key={item}>
                <CheckCircleIcon size={12} />
                {item}
              </li>
            ))}
          </ul>

          <div className={styles.cardFooter}>
            <span className={styles.price}>{pkg.price}</span>
            <button
              type="button"
              className={styles.bookBtn}
              onClick={handleBook}
            >
              Book Now
            </button>
          </div>
        </div>
      </article>

      {/* Full-image Lightbox */}
      {open && (
        <div
          className={styles.lightbox}
          onClick={() => setOpen(false)}
          role="dialog"
          aria-modal="true"
          aria-label={pkg.name}
        >
          <button
            type="button"
            className={styles.closeBtn}
            onClick={() => setOpen(false)}
            aria-label="Close image"
          >
            <CloseIcon size={20} />
          </button>

          <div
            className={styles.lightboxInner}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={pkg.image}
              alt={pkg.name}
              fill
              sizes="90vw"
              className={styles.lightboxImage}
              priority
            />
          </div>
        </div>
      )}
    </>
  );
}