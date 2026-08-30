import type { Metadata } from "next";

import { SiteHeader } from "@/components/home/site-header";
import { Hero } from "@/components/home/hero";
import { Services } from "@/components/home/services";
import { Experience } from "@/components/home/experience";
import { Gallery } from "@/components/home/gallery";
import { AvailabilityPreview } from "@/components/home/availability-preview";
import { FinalCta } from "@/components/home/final-cta";
import { Footer } from "@/components/home/footer";
import { MobileBookingBar } from "@/components/home/mobile-booking-bar";

export const metadata: Metadata = {
  title: "مولر | Barber Studio",
  description:
    "مولر؛ تجربه‌ای مدرن برای اصلاح و استایل. نوبت خود را آنلاین رزرو کنید.",
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <div className="min-h-screen overflow-x-clip">
      <SiteHeader />

      <main>
        <Hero />
        <Services />
        <Experience />
        <Gallery />
        <AvailabilityPreview />
        <FinalCta />
      </main>

      <Footer />

      <MobileBookingBar />
    </div>
  );
}