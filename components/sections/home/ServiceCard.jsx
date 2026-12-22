import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/*
  One service in the home services bento grid.
  `icon` is an <Icon> name, drawn in a pressed-in well next to the number.
  `featured` makes the big tile (larger number and title).
  Usage: <ServiceCard number="01" icon="receipt" title="Medical Billing" text="..." featured className="lg:col-span-2" />
*/
export default function ServiceCard({ number, icon, title, text, featured = false, className }) {
  return (
    <Card interactive className={cn("flex flex-col", featured && "justify-between sm:p-10", className)} data-build="card">
      <div className="flex items-start justify-between gap-4">
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" data-build="icon" />
        </span>
        <span className={cn("service-number", featured && "service-number-featured")} data-build="pop">{number}</span>
      </div>
      <div className={featured ? "mt-16" : "mt-8"}>
        <h3 className={featured ? "heading-2" : "heading-5"} data-build="text">{title}</h3>
        <Text size={featured ? "lg" : "sm"} className="mt-3" data-build="text">{text}</Text>
      </div>
    </Card>
  );
}
