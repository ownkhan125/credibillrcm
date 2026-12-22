import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";

/*
  Small rounded label, from styles/cards.css.
  Variants: "inset" (default, pressed in), "raised".
  `check` shows a check mark before the text.
  Other props (such as data-build) go to the element.

  Usage:
    <Pill check>One-hour response</Pill>
    <Pill variant="raised" data-build="fill">Aging A/R</Pill>
*/
const variantClasses = { inset: "neu-inset-sm", raised: "neu-raised-sm" };

export default function Pill({ variant = "inset", check = false, className, children, ...props }) {
  return (
    <span className={cn("pill", variantClasses[variant], className)} {...props}>
      {check && (
        <span className="pill-icon">
          <Icon name="check" size={18} />
        </span>
      )}
      {children}
    </span>
  );
}
