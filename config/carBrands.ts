// src/config/carBrands.ts
export type CarBrand = {
  id: string;
  name: string;
  logo: string;
};

export const CAR_BRANDS: CarBrand[] = [
  { id: "haval", name: "Haval", logo: "/car-brands/haval.jpeg" },
  { id: "hyundai", name: "Hyundai", logo: "/car-brands/hyundai.jpeg" },
  { id: "toyota", name: "Toyota", logo: "/car-brands/toyota.jpeg" },
  { id: "honda", name: "Honda", logo: "/car-brands/honda.jpeg" },
  { id: "suzuki", name: "Suzuki", logo: "/car-brands/suzuki.jpeg" },
  { id: "chery", name: "Chery", logo: "/car-brands/chery.jpeg" },
  { id: "kia", name: "Kia", logo: "/car-brands/kia.jpeg" },
  { id: "bmw", name: "BMW", logo: "/car-brands/bmw.jpeg" },
  { id: "mercedes", name: "Mercedes", logo: "/car-brands/mercedes.jpeg" },
  { id: "audi", name: "Audi", logo: "/car-brands/audi.jpeg" },
];