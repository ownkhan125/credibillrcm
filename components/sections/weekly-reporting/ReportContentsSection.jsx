import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function ReportContentsSection() {
  return (
    <Panel id="report-contents">
      <Container>
        <SectionHeader title={<>What every report <span className="heading-accent">includes</span></>} />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          <FeatureCard
            icon="receipt"
            title="Claim-level detail"
            text="Every denied, rejected or open claim with its claim ID, payer, codes, billed amount and status."
          />
          <FeatureCard
            icon="clock"
            title="Action taken & turnaround"
            text="Exactly what we did to get each claim reprocessed, and how many days it took to resolve."
          />
          <FeatureCard
            icon="trending-up"
            title="Trend analysis"
            text="After five months we analyze comments to show your top denial causes, payer patterns and pay-per-code."
          />
        </div>
      </Container>
    </Panel>
  );
}
