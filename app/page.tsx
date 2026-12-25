import Hero from "@/components/home/hero/Hero";
import ServiceBar from "@/components/home/service-bar/ServiceBar";
import {
  LazyAbout,
  LazyServices,
  LazyParts,
  LazyWhyChooseUs,
  LazyPackages,
  LazyBookingForm,
} from "@/components/global/LazySections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceBar />
      <LazyAbout />
      <LazyServices />
      <LazyParts />
      <LazyWhyChooseUs />
      <LazyPackages />
      <LazyBookingForm />
    </>
  );
}
