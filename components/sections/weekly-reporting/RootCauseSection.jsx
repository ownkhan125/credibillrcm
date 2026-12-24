import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import DenialCause from "@/components/sections/weekly-reporting/report/DenialCause";

export default function RootCauseSection() {
  return (
    <Panel id="root-cause" tone="inverse">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeader
          className="lg:col-span-5"
          eyebrow="Root-cause intelligence"
          title={<>Where denials come from — <span className="heading-accent">and how we stop them</span></>}
          text="After working your claims, our comments analysis reveals your exact denial patterns and sets proactive front-desk safeguards."
        />
        <ol className="flex flex-col gap-5 lg:col-span-7">
          <DenialCause
            title="Member ID / Eligibility Terminated"
            share={38}
            detail="38% of total denials (685 claims)"
            fix="Pre-visit automated real-time verification before exam"
          />
          <DenialCause
            title="Missing / Incomplete Prior Auth"
            share={24}
            detail="24% of total denials (432 claims)"
            fix="Proactive auth checklist at scheduling time"
          />
          <DenialCause
            title="Modifier 25 / Bundling Rejections"
            share={18}
            detail="18% of total denials (324 claims)"
            fix="Certified coder documentation review pre-submission"
          />
          <DenialCause
            title="Rendering Provider / Taxonomy Mismatch"
            share={12}
            detail="12% of total denials (216 claims)"
            fix="Clearinghouse provider registry taxonomy alignment"
          />
          <DenialCause
            title="Timely Filing Limit Exceeded"
            share={8}
            detail="8% of total denials (144 claims)"
            fix="Strict <24h clean claim turnaround standard"
          />
        </ol>
      </Container>
    </Panel>
  );
}
