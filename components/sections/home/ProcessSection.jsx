import Link from "next/link";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Icon from "@/components/ui/Icon";
import ProcessStep from "@/components/sections/home/ProcessStep";
import ProcessClock from "@/components/sections/home/process/ProcessClock";

export default function ProcessSection() {
  return (
    <Panel id="process">
      <Container>
        <SectionHeader
          eyebrow="How we work"
          align="center"
          title={<>A clear path from first review <span className="heading-accent">to better collections.</span></>}
        />
        <div className="mt-14 lg:mt-16">
          <ProcessClock>
            <ProcessStep number="01" title="Audit" text="We review your claims, denials and A/R." />
            <ProcessStep number="02" title="Plan" text="You see what we found and what we recommend." />
            <ProcessStep number="03" title="Onboard" text="We connect to your systems under a signed BAA, with a plan to protect cash flow." />
            <ProcessStep number="04" title="Manage" text="Our team handles billing, follow-up and denials every working day." />
            <ProcessStep number="05" title="Report" text="You receive clear updates and regular reviews of what is improving." />
          </ProcessClock>
        </div>
        <div className="mt-12 flex justify-center" data-build="fill">
          <Link href="/how-we-work" className="text-link">
            See How We Work
            <Icon name="arrow-right" size={18} motion="nudge" />
          </Link>
        </div>
      </Container>
    </Panel>
  );
}
