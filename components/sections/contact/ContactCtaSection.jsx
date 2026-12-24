import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function ContactCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Prefer an immediate <span className="heading-accent">billing audit?</span></>}
      text="Skip the message and jump straight to your complimentary practice A/R analysis."
    >
      <Button href="/audit" variant="accent" data-build="fill">Claim Your Free Audit</Button>
    </CtaPanel>
  );
}
