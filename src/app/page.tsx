"use client";

import Hero from "@/components/Hero";
import WorkSection from "@/components/WorkSection";
import ServicesSection from "@/components/ServicesSection";
import KudosSection from "@/components/KudosSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-dark">
      <Hero />
      <WorkSection />
      <ServicesSection />
      <KudosSection />
      <Footer />
    </main>
  );
}
