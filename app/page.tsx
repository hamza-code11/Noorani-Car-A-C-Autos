import Hero from "@/components/home/hero/Hero";
import ServiceBar from "@/components/home/service-bar/ServiceBar";
import About from "@/components/home/about/About";
import Services from "@/components/home/services/Services";
import Parts from "@/components/home/parts/Parts";
import WhyChooseUs from "@/components/home/why/WhyChooseUs";
import Packages from "@/components/home/packages/Packages";
import BookingForm from "@/components/home/booking/BookingForm";

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServiceBar />
      <About />
      <Services />
      <Parts />
      <WhyChooseUs />
      <Packages />
      <BookingForm />
    </>
  );
}
