import type { Metadata } from "next";
import Hero from "@/components/home/Hero";
import ServicesPreview from "@/components/home/ServicesPreview";
import WhyChooseUs from "@/components/home/WhyChooseUs";
import Technologies from "@/components/home/Technologies";
import Testimonials from "@/components/home/Testimonials";
import HomeCTA from "@/components/home/HomeCTA";

export const metadata: Metadata = {
  title: "Nusuk Cloud — Building Tomorrow's Technology Today",
  description:
    "Nusuk Cloud delivers world-class custom software, cloud solutions, AI automation, and digital transformation for ambitious businesses worldwide.",
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <ServicesPreview />
      <WhyChooseUs />
      <Technologies />
      <Testimonials />
      <HomeCTA />
    </>
  );
}
