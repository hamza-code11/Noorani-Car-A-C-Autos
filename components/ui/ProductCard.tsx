// src/components/ui/ProductCard.tsx
"use client";

import Image from "next/image";
import styles from "./ProductCard.module.css";
import { BRAND } from "@/config/brand";

export type Product = {
  id: string;
  name: string;
  image: string;
  price: string;
};

type ProductCardProps = {
  product: Product;
};

export default function ProductCard({ product }: ProductCardProps) {
  function handleBuy() {
    const text = `Hello, I want to buy: ${product.name} (${product.price}).`;
    window.open(
      `${BRAND.social.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <article className={styles.card}>
      <div className={styles.imageWrap}>
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 33vw, 25vw"
          className={styles.image}
        />
      </div>

      <div className={styles.info}>
        <div className={styles.textBlock}>
          <h3 className={styles.name}>{product.name}</h3>
          <span className={styles.price}>{product.price}</span>
        </div>

        <button type="button" className={styles.buyBtn} onClick={handleBuy}>
          Buy Now
        </button>
      </div>
    </article>
  );
}
