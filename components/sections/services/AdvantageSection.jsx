import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function AdvantageSection() {
  return (
    <Panel id="advantage">
      <Container>
        <SectionHeader
          eyebrow="The CrediBill Advantage"
          title={<>Why independent practices <span className="heading-accent">trust us</span></>}
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <FeatureCard
            icon="clock"
            title="1-Hour Response SLA"
            text="A dedicated specialist responds to every client query within 60 minutes during business hours."
          />
          <FeatureCard
            icon="code"
            title="Inside Your Existing EHR"
            text="We bill inside the software you already use — Kareo, athenahealth, AdvancedMD, Epic, SimplePractice."
          />
          <FeatureCard
            icon="receipt"
            title="Weekly Claim-by-Claim Transparency"
            text="Every denial, action taken, and current status clearly documented in your weekly report."
          />
          <FeatureCard
            icon="trending-up"
            title="98% Collection Rate"
            text="Over $9M+ in aged denials resolved with proven medical billing and coding precision."
          />
        </div>
      </Container>
    </Panel>
  );
}
