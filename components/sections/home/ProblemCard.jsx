import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";

/*
  One billing problem: its title, its impact and how we fix it.
  Usage: <ProblemCard title="Aging A/R" impact="Cash stays tied up for months" fix="We prioritize..." />
*/
export default function ProblemCard({ title, impact, fix, className }) {
  return (
    <Card className={className} data-build="card">
      <h3 className="heading-4" data-build="spotlight">{title}</h3>
      <p className="problem-impact neu-inset-sm mt-5" data-build="fill">
        <span className="problem-impact-label">Impact:</span> {impact}
      </p>
      <p className="mt-5 flex gap-3 font-semibold text-heading" data-build="fill">
        <span className="text-heading-accent">
          <Icon name="check" size={20} motion="draw" data-build="icon" />
        </span>
        {fix}
      </p>
    </Card>
  );
}
