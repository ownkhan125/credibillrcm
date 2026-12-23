import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/*
  One "why doctors choose us" reason in the dark bento grid.
  `icon` is an <Icon> name, drawn in a pressed-in well next to the number.
  Usage: <ReasonCard number="01" icon="stethoscope" title="A physician's perspective." text="..." className="lg:col-span-7" />
*/
export default function ReasonCard({ number, icon, title, text, className }) {
  return (
    <Card className={cn("flex flex-col gap-10 sm:p-10", className)} data-build="card">
      <div className="flex items-start justify-between gap-4">
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" data-build="icon" />
        </span>
        <span className="service-number service-number-featured" data-build="pop">{number}</span>
      </div>
      <div>
        <h3 className="heading-3" data-build="spotlight">{title}</h3>
        <Text size="lg" className="mt-3 max-w-xl" data-build="text">{text}</Text>
      </div>
    </Card>
  );
}
