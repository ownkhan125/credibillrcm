import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function ServicesSpecialtiesSection() {
  return (
    <Panel id="specialties" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="Specialties"
          title={<>Specialized billing workflows <span className="heading-accent">for 18+ specialties</span></>}
        />
        <div className="mt-14 grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
          <FeatureCard size="sm" title="Primary Care & Family Medicine" text="Fast-moving claim flow with aggressive copay and chronic care management billing." />
          <FeatureCard size="sm" title="Dermatology & Mohs Surgery" text="High-volume modifier 25/59 claims and lesion destruction reimbursement optimization." />
          <FeatureCard size="sm" title="Behavioral Health & Psychiatry" text="Time-based psychotherapy (90837) coding and parity-act denial defense." />
          <FeatureCard size="sm" title="Orthopedic & Spine Surgery" text="Complex global period surgical billing, unbundled procedure appeals, and implant billing." />
          <FeatureCard size="sm" title="Cardiology & Vascular" text="Diagnostic imaging, nuclear testing, and catheterization authorization and coding." />
          <FeatureCard size="sm" title="Physical & Occupational Therapy" text="Timed code units, 8-minute rule compliance, and KX modifier threshold management." />
          <FeatureCard size="sm" title="Urgent Care Clinics" text="High-volume, immediate-turnaround billing with upfront eligibility verification." />
          <FeatureCard size="sm" title="Telehealth & Remote Care" text="Compliant POS 02/10 modifiers and evolving state and federal virtual-care reimbursement." />
        </div>
      </Container>
    </Panel>
  );
}
