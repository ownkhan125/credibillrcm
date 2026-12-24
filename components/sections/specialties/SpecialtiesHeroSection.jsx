import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export default function SpecialtiesHeroSection() {
  return (
    <PageHero
      eyebrow="27+ Medical Specialties Supported"
      title={<>Specialty Medical Billing for <span className="heading-accent">Every Kind of Practice.</span></>}
      text="A biller who knows cardiology isn’t automatically good at psychiatry. We assign billers and certified coders by specialty, so your claims are built around your exact CPT codes, modifiers, and payer guidelines."
    >
      <Button href="/audit" variant="accent" data-build="fill">Find Missing Revenue in My Specialty</Button>
      <Button href="/services" variant="outline" data-build="fill">Explore All Services</Button>
    </PageHero>
  );
}
