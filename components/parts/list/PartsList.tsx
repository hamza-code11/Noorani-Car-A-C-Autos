// src/components/parts/list/PartsList.tsx
"use client";

import { useState } from "react";
import styles from "./PartsList.module.css";
import { PART_CATEGORIES, PARTS } from "@/config/parts";
import ProductCard from "@/components/ui/ProductCard";

export default function PartsList() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? PARTS
      : PARTS.filter((p) => p.category === category);

  return (
    <section className={styles.section}>
      <div className={styles.container}>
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

        {/* Grid */}
        <div className={styles.grid}>
          {filtered.map((part) => (
            <ProductCard key={part.id} product={part} />
          ))}
        </div>
      </div>
    </section>
  );
}
