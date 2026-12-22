import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import ReasonCard from "@/components/sections/home/ReasonCard";

export default function WhyUsSection() {
  return (
    <Panel id="why-us" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="Why doctors choose us"
          title={<>We understand the <span className="heading-accent">chart behind the claim.</span></>}
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-12">
          <ReasonCard
            className="lg:col-span-7"
            number="01"
            icon="stethoscope"
            title="A physician's perspective."
            text="Our founder still practices medicine. He knows how clinical decisions, documentation and reimbursement connect."
          />
          <ReasonCard
            className="lg:col-span-5"
            number="02"
            icon="message"
            title="Answers, not excuses."
            text="You get a real person and a response within one business hour."
          />
          <ReasonCard
            className="lg:col-span-5"
            number="03"
            icon="route"
            title="Every claim has a next step."
            text="No denied claim should sit without an owner, a reason and an action."
          />
          <ReasonCard
            className="lg:col-span-7"
            number="04"
            icon="tag"
            title="Pricing you can understand."
            text="Your proposal explains what is included, with no hidden fees."
          />
        </div>
      </Container>
    </Panel>
  );
}
