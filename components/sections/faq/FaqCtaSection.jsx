import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function FaqCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Still have <span className="heading-accent">questions?</span></>}
      text="Talk with a team founded on one simple belief: doctors should get paid for the care they provide."
    >
      <Button href="/audit" variant="accent" data-build="fill">Let’s Grow Your Practice</Button>
      <Button href="tel:+14694981232" variant="outline" data-build="fill">Call (469) 498-1232</Button>
    </CtaPanel>
  );
}
