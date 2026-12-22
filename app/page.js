import HeroSection from "@/components/sections/home/HeroSection";
import StorySection from "@/components/sections/home/StorySection";
import ProblemsSection from "@/components/sections/home/ProblemsSection";
import ServicesSection from "@/components/sections/home/ServicesSection";
import WhyUsSection from "@/components/sections/home/WhyUsSection";
import SpecialtiesSection from "@/components/sections/home/SpecialtiesSection";
import ProcessSection from "@/components/sections/home/ProcessSection";
import SystemsSection from "@/components/sections/home/SystemsSection";
import AuditCtaSection from "@/components/sections/home/AuditCtaSection";
import FaqSection from "@/components/sections/home/FaqSection";
import FinalCtaSection from "@/components/sections/home/FinalCtaSection";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <StorySection />
      <ProblemsSection />
      <ServicesSection />
      <WhyUsSection />
      <SpecialtiesSection />
      <ProcessSection />
      <SystemsSection />
      <AuditCtaSection />
      <FaqSection />
      <FinalCtaSection />
    </>
  );
}
