import Text from "@/components/ui/Text";

/*
  One step of the home process clock, shown next to the dial. It renders one
  element (not a fragment), so ProcessClock counts it as one step.
  Usage: <ProcessStep number="01" title="Audit" text="We review your claims, denials and A/R." />
*/
export default function ProcessStep({ number, title, text }) {
  return (
    <div>
      <span className="process-step-number" aria-hidden="true">{number}</span>
      <p className="eyebrow">Step {number}</p>
      <h3 className="heading-2 mt-4">{title}</h3>
      <Text size="lg" className="mt-4 max-w-md">{text}</Text>
    </div>
  );
}
