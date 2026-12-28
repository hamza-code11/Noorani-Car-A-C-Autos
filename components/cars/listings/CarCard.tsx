// src/components/cars/listings/CarCard.tsx
"use client";

import { useEffect, useState, useCallback } from "react";
import Image from "next/image";
import {
  WhatsappIcon,
  PhoneIcon,
  CheckCircleIcon,
  ArrowRightIcon,
  CloseIcon,
  ExpandIcon,
} from "@/config/serviceIcons";
import type { Car } from "@/types/car";
import { BRAND } from "@/config/brand";
import styles from "./CarCard.module.css";

export default function CarCard({ car }: { car: Car }) {
  const [idx, setIdx] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [lightbox, setLightbox] = useState(false);
  const telHref = `tel:${BRAND.phone.replace(/[^\d+]/g, "")}`;

  const total = car.images.length;

  const next = useCallback(() => {
    setIdx((p) => (p + 1) % total);
  }, [total]);

  const prev = useCallback(() => {
    setIdx((p) => (p - 1 + total) % total);
  }, [total]);

  // Auto slide (paused while lightbox open)
  useEffect(() => {
    if (total <= 1 || lightbox) return;
    const timer = setInterval(() => setIdx((p) => (p + 1) % total), 3500);
    return () => clearInterval(timer);
  }, [total, lightbox]);

  // Lightbox: Esc to close + body scroll lock + keyboard arrows
  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(false);
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [lightbox, next, prev]);

  function handleInquiry() {
    const text = `Hello, I'm interested in this car:\n\n*${car.title}*\nYear: ${car.year}\nPrice: ${car.price}\nMileage: ${car.mileage}\nFuel: ${car.fuel}\nTransmission: ${car.transmission}\nColor: ${car.color}\nEngine: ${car.engine}\nCondition: ${car.condition}\n\nPlease share more details.`;
    window.open(
      `${BRAND.social.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer"
    );
  }

  return (
    <>
      <article className={styles.card}>
        <div className={styles.top}>
          {/* LEFT — Image slider */}
          <div className={styles.slider}>
            {car.images.map((img, i) => (
              <div
                key={i}
                className={`${styles.slide} ${
                  i === idx ? styles.slideActive : ""
                }`}
                onClick={() => setLightbox(true)}
                role="button"
                tabIndex={0}
                aria-label={`Zoom ${car.title} image ${i + 1}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") setLightbox(true);
                }}
              >
                <Image
                  src={img}
                  alt={`${car.title} — image ${i + 1}`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 68vw"
                  className={styles.image}
                />
              </div>
            ))}

            <span className={styles.badge}>{car.condition}</span>

            {/* Zoom hint */}
            <button
              type="button"
              className={styles.expandBtn}
              onClick={() => setLightbox(true)}
              aria-label="View full image"
            >
              <ExpandIcon size={14} />
            </button>

            {/* Manual arrows */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navPrev}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    prev();
                  }}
                  aria-label="Previous image"
                >
                  <ArrowRightIcon size={16} className={styles.navPrevIcon} />
                </button>
                <button
                  type="button"
                  className={`${styles.navBtn} ${styles.navNext}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    next();
                  }}
                  aria-label="Next image"
                >
                  <ArrowRightIcon size={16} />
                </button>
              </>
            )}

            {total > 1 && (
              <div className={styles.dots}>
                {car.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.dot} ${
                      i === idx ? styles.dotActive : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIdx(i);
                    }}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>
            )}
          </div>

          {/* RIGHT — Details panel */}
          <div className={styles.details}>
            <div className={styles.headBlock}>
              <h3 className={styles.title}>{car.title}</h3>
              <p className={styles.price}>{car.price}</p>
            </div>

            <ul className={styles.specs}>
              <li>
                <span>Year</span>
                <strong>{car.year}</strong>
              </li>
              <li>
                <span>Mileage</span>
                <strong>{car.mileage}</strong>
              </li>
              <li>
                <span>Fuel</span>
                <strong>{car.fuel}</strong>
              </li>
              <li>
                <span>Transmission</span>
                <strong>{car.transmission}</strong>
              </li>
              <li>
                <span>Engine</span>
                <strong>{car.engine}</strong>
              </li>
              <li>
                <span>Color</span>
                <strong>{car.color}</strong>
              </li>
              <li>
                <span>Registered</span>
                <strong>{car.registered}</strong>
              </li>
              <li>
                <span>Owners</span>
                <strong>{car.owners}</strong>
              </li>
            </ul>

            <div className={styles.actions}>
              <button
                type="button"
                className={styles.whatsappBtn}
                onClick={handleInquiry}
              >
                <WhatsappIcon size={15} />
                WhatsApp
              </button>
              <a href={telHref} className={styles.callBtn}>
                <PhoneIcon size={15} />
                Call
              </a>
              <button
                type="button"
                className={styles.showBtn}
                onClick={() => setExpanded((v) => !v)}
                aria-expanded={expanded}
              >
                {expanded ? "Show Less" : "Show More"}
                <ArrowRightIcon
                  size={11}
                  className={`${styles.showIcon} ${
                    expanded ? styles.showIconOpen : ""
                  }`}
                />
              </button>
            </div>
          </div>
        </div>

        {/* BOTTOM — collapsible description + points */}
        <div
          className={`${styles.bottom} ${expanded ? styles.bottomOpen : ""}`}
        >
          <div className={styles.bottomInner}>
            <div className={styles.descList}>
              {car.description.map((para, i) => (
                <p key={i} className={styles.desc}>
                  {para}
                </p>
              ))}
            </div>

            <ul className={styles.points}>
              {car.points.map((point) => (
                <li key={point}>
                  <CheckCircleIcon size={14} />
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </article>

      {/* ---------- FULL VIEW LIGHTBOX ---------- */}
      {lightbox && (
        <div
          className={styles.lightbox}
          onClick={() => setLightbox(false)}
          role="dialog"
          aria-modal="true"
          aria-label={`${car.title} full view`}
        >
          <button
            type="button"
            className={styles.lightboxClose}
            onClick={() => setLightbox(false)}
            aria-label="Close"
          >
            <CloseIcon size={20} />
          </button>

          <span className={styles.lightboxCounter}>
            {idx + 1} / {total}
          </span>

          <div
            className={styles.lightboxStage}
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={car.images[idx]}
              alt={`${car.title} — full image ${idx + 1}`}
              fill
              sizes="100vw"
              className={styles.lightboxImage}
              priority
            />
          </div>

          {total > 1 && (
            <>
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxPrev}`}
                onClick={(e) => {
                  e.stopPropagation();
                  prev();
                }}
                aria-label="Previous image"
              >
                <ArrowRightIcon size={22} className={styles.navPrevIcon} />
              </button>
              <button
                type="button"
                className={`${styles.lightboxNav} ${styles.lightboxNext}`}
                onClick={(e) => {
                  e.stopPropagation();
                  next();
                }}
                aria-label="Next image"
              >
                <ArrowRightIcon size={22} />
              </button>

              <div className={styles.lightboxDots}>
                {car.images.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    className={`${styles.lightboxDot} ${
                      i === idx ? styles.lightboxDotActive : ""
                    }`}
                    onClick={(e) => {
                      e.stopPropagation();
                      setIdx(i);
                    }}
                    aria-label={`Image ${i + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>
      )}
    </>
  );
}
