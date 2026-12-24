import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function OnboardingSection() {
  return (
    <Panel id="onboarding" tone="inverse">
      <Container>
        <SectionHeader
          title={<>No cash-flow disruption <span className="heading-accent">during onboarding</span></>}
          text="New claims go out from day one and your existing A/R keeps being worked — in parallel, not in sequence."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-3">
          <FeatureCard
            icon="clock"
            title="Day 0 billing start"
            text="A dedicated team starts day-to-day billing the same day you sign, so new claims keep moving from the first hour."
          />
          <FeatureCard
            icon="shield-check"
            title="Signed BAA first"
            text="We connect to your systems under a signed Business Associate Agreement, with a plan to protect cash flow."
          />
          <FeatureCard
            icon="bar-chart"
            title="Same numbers, both sides"
            text="Our A/R team documents your starting point — current A/R, posted payments, estimated monthly collections."
          />
        </div>
      </Container>
    </Panel>
  );
}
