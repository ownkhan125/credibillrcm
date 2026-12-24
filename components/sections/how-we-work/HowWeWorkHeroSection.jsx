import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export default function HowWeWorkHeroSection() {
  return (
    <PageHero
      eyebrow="Day 0 Start · No Billing Blackout"
      title={<>A clear path from first review <span className="heading-accent">to better collections.</span></>}
      text="Switching billing companies shouldn’t disrupt your cash flow. We run day-to-day submissions and A/R audits in parallel from the moment you sign."
    >
      <Button href="/audit" variant="accent" data-build="fill">Start With a Free Audit</Button>
      <Button href="/weekly-reporting" variant="outline" data-build="fill">See a Weekly Report</Button>
    </PageHero>
  );
}
