import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function PrinciplesSection() {
  return (
    <Panel id="principles" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="What we believe"
          title={<>Five principles <span className="heading-accent">we won’t compromise on.</span></>}
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-6">
          <FeatureCard className="xl:col-span-2" icon="stethoscope" title="Doctors deserve to be paid." text="Accurate reimbursement keeps independent practices strong." />
          <FeatureCard className="xl:col-span-2" icon="message" title="A denial is a question that deserves an answer." text="We find out why it happened, what can be done and how to prevent it next time." />
          <FeatureCard className="xl:col-span-2" icon="bar-chart" title="Transparency builds trust." text="You should always know where your money stands." />
          <FeatureCard className="xl:col-span-3" icon="heart-pulse" title="Good billing starts with understanding medicine." text="Claims should reflect the care behind them." />
          <FeatureCard className="md:col-span-2 xl:col-span-3" icon="shield-check" title="Independent practices are worth protecting." text="Patients benefit when physicians can stay focused on medicine." />
        </div>
      </Container>
    </Panel>
  );
}
