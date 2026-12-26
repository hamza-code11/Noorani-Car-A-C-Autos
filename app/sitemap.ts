// src/app/sitemap.ts
import type { MetadataRoute } from "next";
import { BRAND } from "@/config/brand";

const PATHS = [
  "",
  "/services",
  "/packages",
  "/parts",
  "/about",
  "/contact",
  "/book-service",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.map((path) => ({ url: `${BRAND.url}${path}` }));
}