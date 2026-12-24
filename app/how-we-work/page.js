import HowWeWorkHeroSection from "@/components/sections/how-we-work/HowWeWorkHeroSection";
import StepsSection from "@/components/sections/how-we-work/StepsSection";
import OnboardingSection from "@/components/sections/how-we-work/OnboardingSection";
import HowWeWorkCtaSection from "@/components/sections/how-we-work/HowWeWorkCtaSection";

export const metadata = {
  title: "How We Work – Day 0 Onboarding & Weekly Reporting | CrediBill RCM",
  description:
    "A clear path from first review to better collections. Day 0 billing start, a 2-business-day audit, a findings plan, and weekly claim-by-claim reporting.",
  openGraph: {
    title: "How We Work – CrediBill RCM",
    description: "Day 0 onboarding with no billing blackout. Audit, plan, onboard, manage, and report – every week.",
  },
};

export default function HowWeWorkPage() {
  return (
    <>
      <HowWeWorkHeroSection />
      <StepsSection />
      <OnboardingSection />
      <HowWeWorkCtaSection />
    </>
  );
}
