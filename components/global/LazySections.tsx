"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState, type ComponentType } from "react";

function lazySection(Component: ComponentType, minHeight = 600) {
  return function LazySection() {
    const ref = useRef<HTMLDivElement>(null);
    const [show, setShow] = useState(false);

    useEffect(() => {
      const el = ref.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setShow(true);
            observer.disconnect();
          }
        },
        { rootMargin: "300px" }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    return (
      <div ref={ref} style={show ? undefined : { minHeight }}>
        {show && <Component />}
      </div>
    );
  };
}

export const LazyAbout = lazySection(
  dynamic(() => import("@/components/home/about/About"), { ssr: false })
);
export const LazyServices = lazySection(
  dynamic(() => import("@/components/home/services/Services"), { ssr: false }),
  800
);
export const LazyParts = lazySection(
  dynamic(() => import("@/components/home/parts/Parts"), { ssr: false })
);
export const LazyWhyChooseUs = lazySection(
  dynamic(() => import("@/components/home/why/WhyChooseUs"), { ssr: false })
);
export const LazyPackages = lazySection(
  dynamic(() => import("@/components/home/packages/Packages"), { ssr: false })
);
export const LazyBookingForm = lazySection(
  dynamic(() => import("@/components/home/booking/BookingForm"), { ssr: false })
);
