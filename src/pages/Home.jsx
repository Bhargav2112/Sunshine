import React from "react";
import StickyHeader from "@/components/site/StickyHeader";
import HeroSection from "@/components/site/HeroSection";
import DoctorProfile from "@/components/site/DoctorProfile";
import TreatmentsRadial from "@/components/site/TreatmentsRadial";
import FeatureSection from "@/components/site/FeatureSection";
import TestimonialsCarousel from "@/components/site/TestimonialsCarousel";
import ProcessTimeline from "@/components/site/ProcessTimeline";
import ConsultationForm from "@/components/site/ConsultationForm";
import FAQSection from "@/components/site/FAQSection";
import WhySunshine from "@/components/site/WhySunshine";
import PremiumFooter from "@/components/site/PremiumFooter";
import FloatingWhatsApp from "@/components/site/FloatingWhatsApp";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-background text-foreground">
      <StickyHeader />
      <HeroSection />
      <DoctorProfile />
      <TreatmentsRadial />
      <FeatureSection />
      <TestimonialsCarousel />
      <ProcessTimeline />
      <ConsultationForm />
      <FAQSection />
      <WhySunshine />
      <PremiumFooter />
      <FloatingWhatsApp />
    </main>
  );
}