import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import ServiceCard from "@/components/sections/home/ServiceCard";

export default function ServicesSection() {
  return (
    <Panel id="services">
      <Container>
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeader
            eyebrow="What we do"
            title={<>One accountable team for your <span className="heading-accent">entire revenue cycle.</span></>}
          />
          <div data-build="fill">
            <Button href="/services" variant="outline">Explore All Services</Button>
          </div>
        </div>
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          <ServiceCard
            featured
            className="md:col-span-2 lg:row-span-2"
            number="01"
            icon="receipt"
            title="Medical Billing"
            text="Clean claims, submitted and followed through to payment."
          />
          <ServiceCard number="02" icon="code" title="Medical Coding" text="CPT, ICD-10 and modifier review that reflects the care you documented." />
          <ServiceCard number="03" icon="shield-check" title="Denial Management" text="Root-cause fixes and timely appeals." />
          <ServiceCard number="04" icon="trending-up" title="A/R Recovery" text="Focused follow-up on unpaid and aging claims." />
          <ServiceCard number="05" icon="id-card" title="Credentialing & Enrollment" text="Payer applications, revalidations and status tracking." />
          <ServiceCard
            className="md:col-span-2"
            number="06"
            icon="user-check"
            title="Eligibility & Prior Authorization"
            text="Fewer surprises before the patient arrives."
          />
          <ServiceCard number="07" icon="bar-chart" title="Reporting & Analytics" text="Plain-language visibility into what is getting paid and what is not." />
          <ServiceCard number="08" icon="headset" title="Virtual Front Desk" text="Trained support for scheduling, calls and patient intake." />
        </div>
      </Container>
    </Panel>
  );
}
