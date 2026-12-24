import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import AccordionItem from "@/components/ui/Accordion";

export default function QuestionsSection() {
  return (
    <Panel id="questions">
      <Container size="narrow" className="flex flex-col gap-5">
        <AccordionItem question="Who founded Credibill RCM?" data-build="card">
          Credibill RCM was founded by Dr. Huzzaifa Mohammad, a practicing dermatologist. He started the company after
          seeing denied claims affect his mother’s psychiatry practice and other doctors in his family.
        </AccordionItem>
        <AccordionItem question="Will switching billing companies disrupt our cash flow?" data-build="card">
          Any transition needs careful planning. We map your open claims, payer access and workflows before taking over,
          so responsibilities are clear and work continues without unnecessary gaps.
        </AccordionItem>
        <AccordionItem question="How quickly can we get started?" data-build="card">
          Timelines depend on your software, payers and current billing setup. After the audit, we will give you a clear
          onboarding plan and start date.
        </AccordionItem>
        <AccordionItem question="What does the free audit include?" data-build="card">
          We review available information on denials, aging A/R, payer trends and recurring claim issues. Then we explain
          the findings and recommended next steps in plain English.
        </AccordionItem>
        <AccordionItem question="Do we have to sign with you after the audit?" data-build="card">
          No. The audit is complimentary, and there is no obligation to work with us.
        </AccordionItem>
        <AccordionItem question="How fast do you start?" data-build="card">
          Day-to-day billing starts the same day you sign, with a dedicated team. In parallel, our A/R team runs a full
          audit in about 2 business days, reviews the findings with you, and then starts working your backlog.
        </AccordionItem>
        <AccordionItem question="What’s in the weekly report?" data-build="card">
          Every denied, rejected or open claim: why it happened, what we did to get it reprocessed, its current status
          and anything we need from you. After five months we analyze all of it to show your top denial causes, which
          payers deny you most and what each code pays.
        </AccordionItem>
        <AccordionItem question="How quickly do you respond?" data-build="card">
          Within 1 hour during business hours, on every client message. We hold ourselves to a strict 1-Hour SLA.
        </AccordionItem>
        <AccordionItem question="Will switching disrupt our cash flow?" data-build="card">
          No. New claims go out from day one and your existing A/R keeps being worked. In our flagship case study,
          collections rose 123% in the very first month.
        </AccordionItem>
        <AccordionItem question="Which software do you work in?" data-build="card">
          Tebra (Kareo), AdvancedMD, athenahealth, eClinicalWorks, NextGen, SimplePractice, Practice Fusion, DrChrono,
          Epic, ModMed, and more. We work inside your system, so your data stays yours.
        </AccordionItem>
        <AccordionItem question="How much does it cost?" data-build="card">
          We quote after the free audit, based on your specialty, volume and what you need. Zero setup surprises and no
          hidden fees.
        </AccordionItem>
      </Container>
    </Panel>
  );
}
