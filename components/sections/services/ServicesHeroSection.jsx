import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export default function ServicesHeroSection() {
  return (
    <PageHero
      eyebrow="1-Hour SLA · All 50 States · Every Specialty"
      title={<>Get paid faster, smarter, <span className="heading-accent">with zero revenue leakage.</span></>}
      text="Billing, backlog recovery, coding audits, and real-time eligibility. Use our complete eight-service revenue engine or start with the specific area costing you most."
    >
      <Button href="/audit" variant="accent" data-build="fill">Get a Free Audit</Button>
      <Button href="/contact" variant="outline" data-build="fill">Talk to Our Team</Button>
    </PageHero>
  );
}
