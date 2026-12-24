import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Timeline from "@/components/ui/Timeline";
import TimelineStep from "@/components/ui/TimelineStep";

export default function ServicesProcessSection() {
  return (
    <Panel id="how-we-work" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="How We Work"
          title={<>Day 0 onboarding with <span className="heading-accent">no billing blackout</span></>}
          text="Switching billing companies shouldn’t disrupt your cash flow. We run day-to-day submissions and A/R audits in parallel from the moment you sign."
        />
        <Timeline className="mt-14">
          <TimelineStep
            number="01"
            badge="Day 0"
            title="Sign up (Day 0)"
            text="You sign and we send a short checklist: practice details, payer list, and logins for your billing software and clearinghouse."
          />
          <TimelineStep
            number="02"
            badge="Day 0"
            title="Billing starts (Day 0)"
            text="A dedicated team starts day-to-day billing the same day, so new claims keep moving from the first hour."
          />
          <TimelineStep
            number="03"
            badge="2 Days"
            title="Initial audit (about 2 business days)"
            text="The A/R team logs in and documents your starting point: current A/R, previous payments posted and estimated monthly collections. You and we work from the same numbers."
          />
          <TimelineStep
            number="04"
            badge="Agreement"
            title="Findings & A/R plan"
            text="We walk you through what we found and agree the plan. Then A/R resolution starts, on aging and current claims."
          />
          <TimelineStep
            number="05"
            badge="Weekly"
            title="Weekly reports (every week)"
            text="Every denial, what we did and where it stands. After five months we analyze comments to show denial causes, payer patterns and what each code pays."
          />
        </Timeline>
      </Container>
    </Panel>
  );
}
