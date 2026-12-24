import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/*
  Raised card with an optional icon, a title and a short text.
  Sizes: "md" (default, big title with the spotlight sweep), "sm" (compact,
  for long lists).
  `icon` is an <Icon> name, drawn in a pressed-in well.

  Usage:
    <FeatureCard icon="clock" title="1-Hour Response SLA" text="..." />
    <FeatureCard size="sm" title="Urgent Care Clinics" text="..." />
*/
export default function FeatureCard({ icon, title, text, size = "md", className }) {
  const compact = size === "sm";

  return (
    <Card className={cn("flex flex-col gap-6", !compact && "sm:p-8", className)} data-build="card">
      {icon && (
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" data-build="icon" />
        </span>
      )}
      <div>
        <h3 className={compact ? "heading-5" : "heading-4"} data-build={compact ? undefined : "spotlight"}>{title}</h3>
        <Text size={compact ? "sm" : "base"} className="mt-3" data-build="text">{text}</Text>
      </div>
    </Card>
  );
}
