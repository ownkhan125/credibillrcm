import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import CoreSpecialtyCard from "@/components/sections/specialties/core/CoreSpecialtyCard";

export default function CoreExpertiseSection() {
  return (
    <Panel id="core-expertise">
      <Container>
        <SectionHeader
          eyebrow="Our Core Expertise"
          title={<>Where We Bring <span className="heading-accent">Particular Depth</span></>}
          text="Specialties our practicing physician founder knows firsthand — where our certified billing team recovers the highest percentages of stuck cash."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <CoreSpecialtyCard
            icon="brain"
            title="Psychiatry"
            text="Time-based psychotherapy codes, parity-act denial defense, and careful documentation for 90832/90834/90837 claims."
          />
          <CoreSpecialtyCard
            icon="heart-pulse"
            title="Behavioral Health"
            text="Credentialing for licensed therapists, group practice billing, and recurring authorization management."
          />
          <CoreSpecialtyCard
            icon="droplet"
            title="Dermatology"
            text="High-volume modifier 25/59 claims, lesion destruction coding, and Mohs surgery reimbursement."
          />
        </div>
      </Container>
    </Panel>
  );
}
