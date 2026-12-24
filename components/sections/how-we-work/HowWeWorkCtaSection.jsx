import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function HowWeWorkCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Ready to see how we’d <span className="heading-accent">work your claims?</span></>}
      text="Start with a complimentary audit. In about 2 business days you’ll see exactly what we’d find."
    >
      <Button href="/audit" variant="accent" data-build="fill">Request Your Free Audit</Button>
    </CtaPanel>
  );
}
