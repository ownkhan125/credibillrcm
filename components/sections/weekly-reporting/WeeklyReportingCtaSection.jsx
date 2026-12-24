import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function WeeklyReportingCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Want this level <span className="heading-accent">of visibility?</span></>}
      text="Start with a free audit and we’ll show you what your current reporting is missing."
    >
      <Button href="/audit" variant="accent" data-build="fill">Request My Free Audit</Button>
    </CtaPanel>
  );
}
