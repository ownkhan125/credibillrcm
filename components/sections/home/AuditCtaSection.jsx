import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Pill from "@/components/ui/Pill";

export default function AuditCtaSection() {
  return (
    <Panel id="audit" tone="inverse">
      <Container>
        <Card className="grid gap-10 sm:p-12 lg:grid-cols-[1.4fr_1fr] lg:items-center lg:p-16" data-build="card">
          <SectionHeader
            eyebrow="Complimentary billing audit"
            title={<>Think your billing is fine? <span className="heading-accent">Let’s make sure.</span></>}
            text="A second set of eyes can reveal revenue your current process has missed. We will review your denials, aging A/R and recurring claim issues, then explain what we find in plain English."
          />
          <Card variant="inset" className="flex flex-col items-start gap-4 sm:p-8">
            <Pill check variant="raised" data-build="fill">No cost</Pill>
            <Pill check variant="raised" data-build="fill">No obligation</Pill>
            <Pill check variant="raised" data-build="fill">Protected under HIPAA safeguards</Pill>
            <div className="mt-4" data-build="fill">
              <Button href="/audit" variant="accent">Request My Free Audit</Button>
            </div>
          </Card>
        </Card>
      </Container>
    </Panel>
  );
}
