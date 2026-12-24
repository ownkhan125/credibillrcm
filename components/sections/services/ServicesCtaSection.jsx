import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function ServicesCtaSection() {
  return (
    <CtaPanel
      id="get-started"
      title={<>Ready to optimize <span className="heading-accent">your revenue cycle?</span></>}
      text="Get a complimentary audit and see exactly where you can recover revenue without changing software."
    >
      <Button href="/audit" variant="accent" data-build="fill">Claim Your Free Audit</Button>
    </CtaPanel>
  );
}
