import FaqHeroSection from "@/components/sections/faq/FaqHeroSection";
import QuestionsSection from "@/components/sections/faq/QuestionsSection";
import FaqCtaSection from "@/components/sections/faq/FaqCtaSection";

export const metadata = {
  title: "FAQ – Switching Billing Companies & Free Audits | CrediBill RCM",
  description:
    "Answers before you switch billing companies: who founded CrediBill, how fast we start, what the free audit includes, and whether switching disrupts cash flow.",
  openGraph: {
    title: "FAQ – CrediBill RCM",
    description: "Before you switch billing companies – answers on onboarding, the free audit, software, and pricing.",
  },
};

export default function FaqPage() {
  return (
    <>
      <FaqHeroSection />
      <QuestionsSection />
      <FaqCtaSection />
    </>
  );
}
