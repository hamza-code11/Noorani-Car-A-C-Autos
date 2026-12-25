// src/components/home/parts/Parts.tsx
"use client";

import { useState } from "react";
import styles from "./Parts.module.css";
import { PART_CATEGORIES, PARTS } from "@/config/parts";
import ProductCard from "@/components/ui/ProductCard";

export default function Parts() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? PARTS
      : PARTS.filter((p) => p.category === category);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        {/* Head */}
        <div className={styles.head}>
          <span className={styles.eyebrow}>SPARE PARTS</span>
          <h2 className={styles.title}>
            Genuine Parts, <span>Right Here</span>
          </h2>
        </div>

        {/* Category filter */}
        <div className={styles.filters}>
          {PART_CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              className={`${styles.filterBtn} ${
                category === cat ? styles.filterActive : ""
              }`}
              onClick={() => setCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Parts grid */}
        <div className={styles.grid}>
          {filtered.map((part) => (
            <ProductCard key={part.id} product={part} />
          ))}
        </div>
      </div>
    </section>
  );
}
