import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function AuditClosingSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>You take care of your patients. <span className="heading-accent">Let me take care of the claims.</span></>}
      text="One doctor helping another see the full picture. Accept your free billing audit today."
    >
      <Button href="#audit-form" variant="accent" data-build="fill">Let’s Grow Your Practice</Button>
      <Button href="tel:+14694981232" variant="outline" data-build="fill">Call (469) 498-1232</Button>
    </CtaPanel>
  );
}
