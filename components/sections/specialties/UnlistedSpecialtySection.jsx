import CtaPanel from "@/components/ui/CtaPanel";
import Button from "@/components/ui/Button";

export default function UnlistedSpecialtySection() {
  return (
    <CtaPanel
      id="unlisted"
      tone="inverse"
      title={<>Don’t See Your Specific <span className="heading-accent">Medical Specialty?</span></>}
      text="We support multi-specialty clinics, ambulatory surgery centers (ASCs), and independent practices nationwide. Speak with an expert biller for your exact taxonomy."
    >
      <Button href="/contact" variant="accent" data-build="fill">Talk to a Specialist</Button>
      <Button href="tel:+14694981232" variant="inverse" data-build="fill">Call (469) 498-1232</Button>
    </CtaPanel>
  );
}
