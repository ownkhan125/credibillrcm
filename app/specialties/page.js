import SpecialtiesHeroSection from "@/components/sections/specialties/SpecialtiesHeroSection";
import CoreExpertiseSection from "@/components/sections/specialties/CoreExpertiseSection";
import PracticesSection from "@/components/sections/specialties/PracticesSection";
import UnlistedSpecialtySection from "@/components/sections/specialties/UnlistedSpecialtySection";
import StandardSection from "@/components/sections/specialties/StandardSection";
import SpecialtiesCtaSection from "@/components/sections/specialties/SpecialtiesCtaSection";

export const metadata = {
  title: "Medical Billing Specialties – Psychiatry, Dermatology & 27 Practices | CrediBill RCM",
  description:
    "Specialty-specific medical billing for 27+ practices including psychiatry, dermatology, cardiology, nephrology, pediatrics & orthopedic surgery. Billing rules change by specialty – your billing partner should too.",
  openGraph: {
    title: "Medical Billing Specialties – CrediBill RCM",
    description:
      "Specialty-specific billing workflows for psychiatry, behavioral health, dermatology and independent practices across 27+ specialties.",
  },
};

export default function SpecialtiesPage() {
  return (
    <>
      <SpecialtiesHeroSection />
      <CoreExpertiseSection />
      <PracticesSection />
      <UnlistedSpecialtySection />
      <StandardSection />
      <SpecialtiesCtaSection />
    </>
  );
}
