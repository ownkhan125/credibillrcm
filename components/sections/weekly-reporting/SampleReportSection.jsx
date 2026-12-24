import Link from "next/link";
import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";
import ReportRow from "@/components/sections/weekly-reporting/report/ReportRow";

const COLUMNS = ["Claim ID", "Payer", "CPT / Codes", "Billed", "Status", "CrediBill Action Taken", "Turnaround"];

export default function SampleReportSection() {
  return (
    <Panel id="sample-report">
      <Container>
        <SectionHeader
          eyebrow="Sample Weekly A/R Deliverable"
          title={<>What your weekly report <span className="heading-accent">actually looks like</span></>}
        />
        <Card className="report-card mt-14" data-build="card">
          <Pill check variant="raised" data-build="fill">Overturned this week: $14,210</Pill>
          <table className="report-table">
            <thead>
              <tr>
                {COLUMNS.map((column) => (
                  <th key={column} scope="col" className="eyebrow">{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              <ReportRow
                labels={COLUMNS}
                claim="CLM-9082"
                payer="Blue Cross Blue Shield"
                codes="99214-25, 17000"
                billed="$420.00"
                status="Paid — $362.40"
                action="Modifier 25 documentation resubmitted with medical record; approved on 1st re-review."
                turnaround="4 days"
              />
              <ReportRow
                labels={COLUMNS}
                claim="CLM-9095"
                payer="UnitedHealthcare"
                codes="90837"
                billed="$210.00"
                status="Reprocessed — Awaiting Remittance"
                action="Corrected NPI rendering taxonomy ID; cleared clearinghouse scrub."
                turnaround="2 days"
              />
              <ReportRow
                labels={COLUMNS}
                claim="CLM-9104"
                payer="Aetna"
                codes="99204"
                billed="$310.00"
                status="Overturned on Appeal"
                action="Appealed medical necessity with clinical notes; payer paid 100% of allowable."
                turnaround="6 days"
              />
              <ReportRow
                labels={COLUMNS}
                claim="CLM-9120"
                payer="Medicare Part B"
                codes="11102, 11103"
                billed="$580.00"
                status="Paid — $512.80"
                action="Secondary Medicare crossover resolved via clearinghouse direct link."
                turnaround="3 days"
              />
            </tbody>
          </table>
        </Card>
        <div className="mt-10 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
          <Text size="lg" className="max-w-2xl" data-build="text">
            You see claim numbers, exact payer comments, and paid dates — not a vague percentage summary.
          </Text>
          <div data-build="fill">
            <Link href="/audit" className="text-link">
              Request your practice audit report
              <Icon name="arrow-right" size={18} motion="nudge" />
            </Link>
          </div>
        </div>
      </Container>
    </Panel>
  );
}
