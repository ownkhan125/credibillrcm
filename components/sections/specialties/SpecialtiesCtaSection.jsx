import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function SpecialtiesCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Find your specialty <span className="heading-accent">billing partner</span></>}
      text="Tell us your specialty and we will review your open claims, denials, and aging A/R."
      note="1-hour response · No obligation · Signed BAA"
    >
      <Button href="/audit" variant="accent" data-build="fill">Request Your Free Specialty Audit</Button>
    </CtaPanel>
  );
}
