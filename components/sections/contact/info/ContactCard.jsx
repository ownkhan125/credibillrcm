import Card from "@/components/ui/Card";
import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import { cn } from "@/lib/cn";

/*
  One way to reach us: icon, label, the main line (a link or text) and a
  short note under it.

  Usage: <ContactCard icon="phone" label="Direct Phone" note="Mon-Fri..."><a href="tel:...">...</a></ContactCard>
*/
export default function ContactCard({ icon, label, note, className, children }) {
  return (
    <Card className={cn("flex flex-col gap-5 sm:p-8", className)} data-build="card">
      <span className="icon-well neu-inset-sm">
        <Icon name={icon} size={22} motion="draw" data-build="icon" />
      </span>
      <div className="flex flex-col gap-2">
        <p className="eyebrow">{label}</p>
        <div className="heading-5">{children}</div>
        <Text size="sm">{note}</Text>
      </div>
    </Card>
  );
}
