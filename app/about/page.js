import AboutHeroSection from "@/components/sections/about/AboutHeroSection";
import OriginSection from "@/components/sections/about/OriginSection";
import SearchSection from "@/components/sections/about/SearchSection";
import RightPeopleSection from "@/components/sections/about/RightPeopleSection";
import FoundingSection from "@/components/sections/about/FoundingSection";
import PrinciplesSection from "@/components/sections/about/PrinciplesSection";
import TeamSection from "@/components/sections/about/TeamSection";
import AboutCtaSection from "@/components/sections/about/AboutCtaSection";

export const metadata = {
  title: "Our Story: Founded by Dr. Huzzaifa Mohammad | Credibill RCM",
  description:
    "After years of switching billers and billing companies, a practicing dermatologist partnered with veteran RCM experts to build the billing company doctors deserve.",
  openGraph: {
    title: "Our Story – Founded by Dr. Huzzaifa Mohammad | Credibill RCM",
    description: "A doctor went looking for a billing partner he could trust. When he couldn’t find one, he built Credibill RCM.",
  },
};

export default function AboutPage() {
  return (
    <>
      <AboutHeroSection />
      <OriginSection />
      <SearchSection />
      <RightPeopleSection />
      <FoundingSection />
      <PrinciplesSection />
      <TeamSection />
      <AboutCtaSection />
    </>
  );
}
