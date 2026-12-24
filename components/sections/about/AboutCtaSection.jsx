import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function AboutCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>You shouldn’t have to switch billers <span className="heading-accent">to find one who cares.</span></>}
      text="Dr. Huzzaifa spent years searching for the right billing partner so you don’t have to. Let’s look at your billing together. We’ll show you what’s working, what isn’t and where revenue may be waiting."
    >
      <Button href="/audit" variant="accent" data-build="fill">Request My Free Audit</Button>
      <Button href="tel:+14694981232" variant="outline" data-build="fill">Call (469) 498-1232</Button>
    </CtaPanel>
  );
}
