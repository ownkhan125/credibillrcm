import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import ProblemCard from "@/components/sections/home/ProblemCard";

export default function ProblemsSection() {
  return (
    <Panel id="problems">
      <Container>
        <SectionHeader
          eyebrow="Sound familiar?"
          title={<>You finished the visit. <span className="heading-accent">Your revenue shouldn’t be unfinished.</span></>}
          text="Most billing problems stay hidden until the money is already late. We look for them early."
        />
        <div className="mt-14 grid gap-8 md:grid-cols-2 lg:grid-cols-6">
          <ProblemCard
            className="lg:col-span-3"
            title="Denied claims nobody chases"
            impact="Earned revenue quietly expires"
            fix="We find the cause, correct it and follow through"
          />
          <ProblemCard
            className="lg:col-span-3"
            title="Aging A/R"
            impact="Cash stays tied up for months"
            fix="We prioritize balances by value and filing deadline"
          />
          <ProblemCard
            className="lg:col-span-2"
            title="Vague billing reports"
            impact="You cannot tell what is really happening"
            fix="We show what was denied, why and what happens next"
          />
          <ProblemCard
            className="lg:col-span-2"
            title="Credentialing delays"
            impact="New providers wait to get paid"
            fix="We track enrollment from application to approval"
          />
          <ProblemCard
            className="md:col-span-2 lg:col-span-2"
            title="Authorization gaps"
            impact="Claims fail after care is delivered"
            fix="We verify coverage and requirements before the visit"
          />
        </div>
      </Container>
    </Panel>
  );
}
