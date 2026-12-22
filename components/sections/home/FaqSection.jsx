import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import AccordionItem from "@/components/ui/Accordion";

export default function FaqSection() {
  return (
    <Panel id="faq">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeader
          className="lg:col-span-4"
          title={<>Before you switch <span className="heading-accent">billing companies.</span></>}
        />
        <div className="flex flex-col gap-5 lg:col-span-8">
          <AccordionItem question="Who founded Credibill RCM?" data-build="card">
            Credibill RCM was founded by Dr. Huzzaifa Mohammad, a practicing dermatologist. He started the company after
            seeing denied claims affect his mother&apos;s psychiatry practice and other doctors in his family.
          </AccordionItem>
          <AccordionItem question="Will switching billing companies disrupt our cash flow?" data-build="card">
            Any transition needs careful planning. We map your open claims, payer access and workflows before taking
            over, so responsibilities are clear and work continues without unnecessary gaps.
          </AccordionItem>
          <AccordionItem question="How quickly can we get started?" data-build="card">
            Timelines depend on your software, payers and current billing setup. After the audit, we will give you a
            clear onboarding plan and start date.
          </AccordionItem>
          <AccordionItem question="What does the free audit include?" data-build="card">
            We review available information on denials, aging A/R, payer trends and recurring claim issues. Then we
            explain the findings and recommended next steps in plain English.
          </AccordionItem>
          <AccordionItem question="Do we have to sign with you after the audit?" data-build="card">
            No. The audit is complimentary, and there is no obligation to work with us.
          </AccordionItem>
        </div>
      </Container>
    </Panel>
  );
}
