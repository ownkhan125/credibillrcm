import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";

export default function WeeklyReportingHeroSection() {
  return (
    <PageHero
      eyebrow="Weekly Claim-by-Claim Reporting"
      title={<>Every denial. What we did. <span className="heading-accent">Where it stands.</span></>}
      text="No vague percentage summaries. Every week you get a report that shows each denied, rejected or open claim — the reason, the action we took, and its current status."
      aside={
        <Card className="report-summary" data-build="card">
          <p className="report-summary-week">
            <span className="eyebrow">Week Ending</span>
            <span className="heading-5">Nov 14, 2026</span>
          </p>
          <dl className="report-summary-stats">
            <div className="report-stat neu-inset-sm">
              <dt className="eyebrow">Submitted</dt>
              <dd className="report-stat-value" data-build="pop">$142,850</dd>
            </div>
            <div className="report-stat neu-inset-sm">
              <dt className="eyebrow">Collected</dt>
              <dd className="report-stat-value" data-build="pop">$128,420</dd>
            </div>
            <div className="report-stat neu-inset-sm">
              <dt className="eyebrow">Clean Claim Rate</dt>
              <dd className="report-stat-value" data-build="pop">98.4%</dd>
            </div>
          </dl>
        </Card>
      }
    >
      <Button href="/audit" variant="accent" data-build="fill">Request Your Report</Button>
    </PageHero>
  );
}
