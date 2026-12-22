import { cn } from "@/lib/cn";

/*
  Paragraph with text classes from styles/typography.css.
  Sizes: "lg" (lead-text), "base" (default, body-text), "sm" (small-text).
  Other props (such as data-build) go to the <p>.

  Usage:
    <Text>Normal paragraph.</Text>
    <Text size="lg" className="mt-4" data-build="text">Intro paragraph.</Text>
*/
const sizeClasses = { lg: "lead-text", base: "body-text", sm: "small-text" };

export default function Text({ size = "base", className, children, ...props }) {
  return <p className={cn(sizeClasses[size], className)} {...props}>{children}</p>;
}
