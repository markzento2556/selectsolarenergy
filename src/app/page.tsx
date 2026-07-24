'use client';

import AnnouncementBar from '@/components/layout/AnnouncementBar';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HeroSection from '@/components/sections/HeroSection';
import ServicesSection from '@/components/sections/ServicesSection';
import WhyChooseUsSection from '@/components/sections/WhyChooseUsSection';
import CalculatorSection from '@/components/sections/CalculatorSection';
import ProcessSection from '@/components/sections/ProcessSection';
import BenefitsSection from '@/components/sections/BenefitsSection';
import ProjectsSection from '@/components/sections/ProjectsSection';
import TestimonialsSection from '@/components/sections/TestimonialsSection';
import FAQSection from '@/components/sections/FAQSection';
import ServiceAreaSection from '@/components/sections/ServiceAreaSection';
import ContactSection from '@/components/sections/ContactSection';
import CTASection from '@/components/sections/CTASection';
import MobileCTA from '@/components/layout/MobileCTA';

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      {/* Sticky Header Group: Announcement Bar + Navbar */}
      <div className="sticky top-0 z-50">
        <AnnouncementBar />
        <Navbar />
      </div>

      <main className="flex-1">
        <HeroSection />
        <ServicesSection />
        <WhyChooseUsSection />
        <CalculatorSection />
        <ProcessSection />
        <BenefitsSection />
        <ProjectsSection />
        <TestimonialsSection />
        <FAQSection />
        <ServiceAreaSection />
        <ContactSection />
        <CTASection />
      </main>

      <Footer />
      <MobileCTA />
    </div>
  );
}
