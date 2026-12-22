import { cn } from "@/lib/cn";

/*
  Small label above a section title, on a raised plate held by two screws
  (.eyebrow and .eyebrow-plate in styles/typography.css).
  Other props (such as data-build="fill") go to the element.

  Usage: <Eyebrow data-build="fill">How we work</Eyebrow>
*/
export default function Eyebrow({ className, children, ...props }) {
  return (
    <p className={cn("eyebrow eyebrow-plate neu-raised-sm", className)} {...props}>
      {children}
    </p>
  );
}
