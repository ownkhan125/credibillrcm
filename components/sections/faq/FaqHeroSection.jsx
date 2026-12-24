import PageHero from "@/components/ui/PageHero";

export default function FaqHeroSection() {
  return (
    <PageHero
      eyebrow="Frequently Asked Questions"
      title={<>Before you switch <span className="heading-accent">billing companies.</span></>}
      text="Straight answers on how we start, what the free audit includes, and whether switching will disrupt your cash flow."
    />
  );
}
