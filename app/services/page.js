import ServicesHeroSection from "@/components/sections/services/ServicesHeroSection";
import CapabilitiesSection from "@/components/sections/services/CapabilitiesSection";
import ServicesProcessSection from "@/components/sections/services/ServicesProcessSection";
import AdvantageSection from "@/components/sections/services/AdvantageSection";
import ServicesSpecialtiesSection from "@/components/sections/services/ServicesSpecialtiesSection";
import ServicesCtaSection from "@/components/sections/services/ServicesCtaSection";

export const metadata = {
  title: "Medical Billing & RCM Services – CrediBill RCM",
  description:
    "Full revenue cycle coverage: medical billing, coding, credentialing, eligibility verification, A/R recovery, virtual front office, and weekly analytics.",
  openGraph: {
    title: "Medical Billing & RCM Services – CrediBill RCM",
    description: "End-to-end revenue cycle management designed to optimize your practice’s revenue.",
  },
};

export default function ServicesPage() {
  return (
    <>
      <ServicesHeroSection />
      <CapabilitiesSection />
      <ServicesProcessSection />
      <AdvantageSection />
      <ServicesSpecialtiesSection />
      <ServicesCtaSection />
    </>
  );
}
