import { cn } from "@/lib/cn";

/*
  Neumorphic card, from styles/cards.css and styles/neumorphism.css.
  Variants: "raised" (default, pops out), "inset" (pressed in).
  `interactive` lifts the card on hover (use for linked cards).
  `as` changes the element (default "div"). Other props (such as
  data-build="card") go to the element.

  Usage:
    <Card data-build="card">...</Card>
    <Card variant="inset">...</Card>
    <Card as="article" interactive>...</Card>
*/
const variantClasses = { raised: "neu-raised", inset: "neu-inset" };

export default function Card({ as: Tag = "div", variant = "raised", interactive = false, className, children, ...props }) {
  return (
    <Tag className={cn("card", variantClasses[variant], interactive && "card-interactive", className)} {...props}>
      {children}
    </Tag>
  );
}
