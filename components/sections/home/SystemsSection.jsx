import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Marquee from "@/components/animations/Marquee";
import SystemChip from "@/components/sections/home/systems/SystemChip";

export default function SystemsSection() {
  return (
    <Panel id="systems">
      <Container>
        <Card variant="inset" className="flex flex-col gap-10 sm:p-12" data-build="card">
          <div className="grid gap-6 lg:grid-cols-2 lg:items-end">
            <h2 className="heading-2" data-build="spotlight">
              We work inside the <span className="heading-accent">systems you already use.</span>
            </h2>
            <Text size="lg" data-build="text">
              No need to replace your EHR. We support common platforms, including SimplePractice, TherapyNotes, ModMed,
              Tebra, athenahealth, AdvancedMD, eClinicalWorks and DrChrono.
            </Text>
          </div>
          <div data-build="fill">
            <Marquee>
              <SystemChip logo="simplepractice">SimplePractice</SystemChip>
              <SystemChip logo="therapynotes">TherapyNotes</SystemChip>
              <SystemChip logo="modmed">modmed®</SystemChip>
              <SystemChip logo="tebra">tebra</SystemChip>
              <SystemChip logo="athenahealth">athenahealth</SystemChip>
              <SystemChip logo="advancedmd">AdvancedMD</SystemChip>
              <SystemChip logo="eclinicalworks">eClinicalWorks</SystemChip>
              <SystemChip logo="drchrono">drchrono</SystemChip>
            </Marquee>
          </div>
        </Card>
      </Container>
    </Panel>
  );
}
