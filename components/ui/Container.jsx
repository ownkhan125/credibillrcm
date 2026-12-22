import { cn } from "@/lib/cn";

/*
  Page width + side padding, from styles/layout.css.
  Sizes: "default" (80rem), "narrow" (64rem).

  Usage:
    <Container>...</Container>
    <Container size="narrow" className="mt-12">...</Container>
*/
const sizeClasses = { default: "", narrow: "site-container-narrow" };

export default function Container({ size = "default", className, children }) {
  return <div className={cn("site-container", sizeClasses[size], className)}>{children}</div>;
}
