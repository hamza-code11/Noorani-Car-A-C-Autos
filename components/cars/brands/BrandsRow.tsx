// src/components/cars/brands/BrandsRow.tsx
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ArrowRightIcon } from "@/config/serviceIcons";
import styles from "./BrandsRow.module.css";
import { CAR_BRANDS } from "@/config/carBrands";
import { BRAND } from "@/config/brand";

export default function BrandsRow() {
  const [index, setIndex] = useState(0);
  const [itemWidth, setItemWidth] = useState(0);
  const firstItemRef = useRef<HTMLDivElement>(null);

  const total = CAR_BRANDS.length;

  // Measure one item width
  useEffect(() => {
    if (firstItemRef.current) {
      const rect = firstItemRef.current.getBoundingClientRect();
      const parent = firstItemRef.current.parentElement;
      const style = parent ? window.getComputedStyle(parent) : null;
      const gap = style
        ? parseFloat(style.columnGap || style.gap || "0")
        : 0;
      setItemWidth(rect.width + gap);
    }
  }, []);

  function goPrev() {
    setIndex((prev) => (prev - 1 + total) % total);
  }

  function goNext() {
    setIndex((prev) => (prev + 1) % total);
  }

  const translateX = -(index * itemWidth);

  return (
    <section className={styles.section} aria-label="Car brands we buy and sell">
      <div className={styles.container}>
        <div className={styles.head}>
          <h2 className={styles.title}>
            We Buy &amp; Sell <span>Cars</span> Of All These Brands
          </h2>
          <p className={styles.subtitle}>
            {BRAND.name} deals in buying and selling of all major car brands.
          </p>
        </div>
      </div>

      <div className={styles.marqueeWrap}>
        {/* Left arrow */}
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowLeft}`}
          onClick={goPrev}
          aria-label="Previous brands"
        >
          <ArrowRightIcon size={18} className={styles.arrowLeftIcon} />
        </button>

        {/* Track */}
        <div className={styles.marquee}>
          <div
            className={styles.track}
            style={{
              transform: `translateX(${translateX}px)`,
              transition: "transform 0.4s ease",
            }}
          >
            {[...CAR_BRANDS, ...CAR_BRANDS].map((brand, idx) => (
              <div
                key={`${brand.id}-${idx}`}
                className={styles.item}
                ref={idx === 0 ? firstItemRef : undefined}
              >
                <div className={styles.logoWrap}>
                  <Image
                    src={brand.logo}
                    alt={brand.name}
                    width={180}
                    height={180}
                    sizes="(max-width: 640px) 88px, (max-width: 1024px) 104px, 124px"
                    className={styles.logo}
                  />
                </div>
                <span className={styles.name}>{brand.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right arrow */}
        <button
          type="button"
          className={`${styles.arrow} ${styles.arrowRight}`}
          onClick={goNext}
          aria-label="Next brands"
        >
          <ArrowRightIcon size={18} />
        </button>
      </div>
    </section>
  );
}
