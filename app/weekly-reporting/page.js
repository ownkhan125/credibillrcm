import WeeklyReportingHeroSection from "@/components/sections/weekly-reporting/WeeklyReportingHeroSection";
import SampleReportSection from "@/components/sections/weekly-reporting/SampleReportSection";
import RootCauseSection from "@/components/sections/weekly-reporting/RootCauseSection";
import ReportContentsSection from "@/components/sections/weekly-reporting/ReportContentsSection";
import WeeklyReportingCtaSection from "@/components/sections/weekly-reporting/WeeklyReportingCtaSection";

export const metadata = {
  title: "Weekly Reporting & Claim-by-Claim Transparency | CrediBill RCM",
  description:
    "Every denied, rejected or open claim – why it happened, what we did, and where it stands. See a sample weekly A/R report and denial root-cause analytics.",
  openGraph: {
    title: "Weekly Reporting – CrediBill RCM",
    description: "No vague percentage summaries. Claim numbers, exact payer comments, and paid dates – every week.",
  },
};

export default function WeeklyReportingPage() {
  return (
    <>
      <WeeklyReportingHeroSection />
      <SampleReportSection />
      <RootCauseSection />
      <ReportContentsSection />
      <WeeklyReportingCtaSection />
    </>
  );
}
