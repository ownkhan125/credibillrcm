import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import ServiceDetailCard from "@/components/sections/services/capabilities/ServiceDetailCard";

export default function CapabilitiesSection() {
  return (
    <Panel id="capabilities">
      <Container>
        <SectionHeader
          eyebrow="Comprehensive RCM Capabilities"
          title={<>Eight specialized services, <span className="heading-accent">one unified recovery team</span></>}
          text="Every service is handled inside the EHR/PM software you already use with a dedicated specialist and weekly transparent reporting."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2">
          <ServiceDetailCard
            id="billing-analytics"
            number="01"
            icon="bar-chart"
            tags={["Root-Cause Intelligence", "1-Hour SLA"]}
            title="Billing Analytics"
            text="Stop leaking revenue to repeated denials. Our analytics dissect clearinghouse and payer rejections by root cause, NPI, and CPT code so issues are eliminated before the claim is ever generated."
            deliverables={[
              "Root-cause denial classification",
              "Payer reimbursement turnaround metrics",
              "Pay-per-code optimization audits",
              "Actionable weekly executive dashboards",
            ]}
          />
          <ServiceDetailCard
            id="revenue-cycle-management"
            number="02"
            icon="route"
            tags={["End-to-End", "1-Hour SLA"]}
            title="Revenue Cycle Management"
            text="A seamless end-to-end RCM engine built for independent practices. We handle front-to-back billing so your clinical team stays 100% focused on patient care while reimbursements arrive on time."
            deliverables={[
              "Real-time pre-visit eligibility & benefits",
              "Charge capture & daily scrubbed submissions",
              "Electronic remittance & zero-balance posting",
              "Patient statement & balance communication",
            ]}
          />
          <ServiceDetailCard
            id="credentialing"
            number="03"
            icon="id-card"
            tags={["All 50 States", "1-Hour SLA"]}
            title="Credentialing & Enrollment"
            text="Delays in payer enrollment cost thousands in unbillable encounters. We handle initial enrollment, CAQH management, panel contracting, and re-credentialing with zero gaps in billing."
            deliverables={[
              "Commercial, Medicare & Medicaid enrollment",
              "CAQH profile setup & quarterly re-attestation",
              "Taxonomy registry & NPI alignment",
              "Payer contract fee schedule reviews",
            ]}
          />
          <ServiceDetailCard
            id="medical-billing"
            number="04"
            icon="receipt"
            tags={["Daily Submissions", "1-Hour SLA"]}
            title="Medical Billing Management"
            text="We bill inside your existing EHR/PM system. Every claim is scrubbed against 100+ payer rules before submission, and unpaid claims are followed up relentlessly until paid."
            deliverables={[
              "Daily clean claim submission (<24h turnaround)",
              "Automated clearinghouse rejections resolution",
              "Diligent follow-up on 30+ day open claims",
              "Secondary & tertiary claim processing",
            ]}
          />
          <ServiceDetailCard
            id="medical-coding"
            number="05"
            icon="code"
            tags={["CPT & Modifiers", "1-Hour SLA"]}
            title="Medical Coding Services"
            text="Accurate coding is the difference between full reimbursement and an unexpected audit. Our certified coders verify documentation, apply correct modifiers, and ensure CMS and HIPAA compliance."
            deliverables={[
              "CPT, ICD-10-CM & HCPCS Level II coding",
              "E/M leveling & documentation integrity checks",
              "Modifier audits (25, 59, 79, XE, etc.)",
              "CMS, OIG & HIPAA compliance reviews",
            ]}
          />
          <ServiceDetailCard
            id="ar-recovery"
            number="06"
            icon="trending-up"
            tags={["Backlog Recovery", "1-Hour SLA"]}
            title="A/R Recovery & Denial Management"
            text="Do not write off aged A/R. Our dedicated recovery squad audits aging buckets (30/60/90/120+ days), identifies overturned denial arguments, and aggressively recovers stuck cash."
            deliverables={[
              "A/R aging bucket analysis (oldest filing deadlines first)",
              "Formal level 1, 2, and external appeal submissions",
              "Payer representative phone follow-ups",
              "98% average recovery on aged receivable pools",
            ]}
          />
          <ServiceDetailCard
            id="eligibility"
            number="07"
            icon="user-check"
            tags={["Pre-Visit Verification", "1-Hour SLA"]}
            title="Eligibility & Prior Authorization"
            text="Over 65% of denials stem from front-desk eligibility or missing prior auth. We verify active coverage and secure required payer approvals before the patient sits in your exam chair."
            deliverables={[
              "Real-time copay, deductible & co-insurance check",
              "Prior authorization submission & tracking",
              "Referral coordination & specialist approvals",
              "Elimination of eligibility-related rejections",
            ]}
          />
          <ServiceDetailCard
            id="virtual-front-office"
            number="08"
            icon="headset"
            tags={["Staff Extension", "1-Hour SLA"]}
            title="Virtual Front Office Assistance"
            text="Relieve your on-site medical staff. Our HIPAA-trained virtual front desk team answers inbound calls, schedules visits, collects patient intake information, and manages appointment reminders."
            deliverables={[
              "Patient scheduling & schedule density management",
              "Patient intake paperwork & ID verification",
              "Inbound caller triaging & patient queries",
              "1-hour response policy across all channels",
            ]}
          />
        </div>
      </Container>
    </Panel>
  );
}
