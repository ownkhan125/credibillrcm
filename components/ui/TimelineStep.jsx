import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";

/*
  One step of a <Timeline>: a raised number on the track, then a card with
  an optional small badge (when it happens), the title and a short text.

  Usage: <TimelineStep number="01" badge="Day 0" title="Sign up (Day 0)" text="You sign and..." />
*/
export default function TimelineStep({ number, badge, title, text }) {
  return (
    <li className="timeline-step">
      <span className="timeline-number neu-raised-sm" data-build="pop">{number}</span>
      <Card className="timeline-card" data-build="card">
        {badge && <Pill variant="raised" className="mb-5">{badge}</Pill>}
        <h3 className="heading-5">{title}</h3>
        <Text size="sm" className="mt-3 text-foreground" data-build="text">{text}</Text>
      </Card>
    </li>
  );
}
