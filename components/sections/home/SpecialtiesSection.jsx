import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Icon from "@/components/ui/Icon";

export default function SpecialtiesSection() {
  return (
    <Panel id="specialties">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-8 lg:col-span-5">
          <SectionHeader
            eyebrow="Specialties"
            title={<>Billing rules change by specialty. <span className="heading-accent">Your billing partner should too.</span></>}
            text="We bring particular depth to psychiatry, behavioral health and dermatology, and we support independent practices across primary care and other specialties."
          />
          <div data-build="fill">
            <Button href="/specialties">Find Your Specialty</Button>
          </div>
        </div>

        <Card variant="inset" className="flex flex-col gap-8 sm:p-10 lg:col-span-7" data-build="card">
          <div className="grid gap-5 sm:grid-cols-3">
            <Card className="specialty-tile" data-build="fill">
              <span className="icon-well neu-inset-sm">
                <Icon name="brain" size={22} motion="draw" data-build="icon" />
              </span>
              <span className="heading-5">Psychiatry</span>
            </Card>
            <Card className="specialty-tile" data-build="fill">
              <span className="icon-well neu-inset-sm">
                <Icon name="heart-pulse" size={22} motion="draw" data-build="icon" />
              </span>
              <span className="heading-5">Behavioral Health</span>
            </Card>
            <Card className="specialty-tile" data-build="fill">
              <span className="icon-well neu-inset-sm">
                <Icon name="droplet" size={22} motion="draw" data-build="icon" />
              </span>
              <span className="heading-5">Dermatology</span>
            </Card>
          </div>
          <div className="flex flex-wrap gap-4">
            <Pill variant="raised" data-build="fill">Primary Care</Pill>
            <Pill variant="raised" data-build="fill">Family Medicine</Pill>
            <Pill variant="raised" data-build="fill">Orthopedics</Pill>
            <Pill variant="raised" data-build="fill">Cardiology</Pill>
            <Pill variant="raised" data-build="fill">Urgent Care</Pill>
            <Pill variant="raised" data-build="fill">Telehealth</Pill>
            <Pill variant="raised" data-build="fill">Physical Therapy</Pill>
            <Pill variant="raised" data-build="fill">Internal Medicine</Pill>
            <Pill variant="raised" data-build="fill">Pediatrics</Pill>
          </div>
        </Card>
      </Container>
    </Panel>
  );
}
