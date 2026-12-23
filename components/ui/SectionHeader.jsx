import { cn } from "@/lib/cn";
import Eyebrow from "@/components/ui/Eyebrow";

/*
  Eyebrow + title + intro text of a section, from styles/panels.css
  and styles/typography.css. Each part is built on scroll.
  Align: "left" (default), "center".
  plainTitle: the title shows as plain text, without the spotlight sweep.

  Usage:
    <SectionHeader
      eyebrow="Services"
      title={<>One team for the <span className="heading-accent">whole job</span></>}
      text="Short intro sentence."
      align="center"
    />
    <SectionHeader eyebrow="Services" title="Plain heading" plainTitle />
*/
export default function SectionHeader({ eyebrow, title, text, align = "left", plainTitle = false, className }) {
  return (
    <div className={cn("section-header", align === "center" && "section-header-center", className)}>
      {eyebrow && <Eyebrow data-build="fill">{eyebrow}</Eyebrow>}
      <h2 className="heading-2" data-build={plainTitle ? undefined : "spotlight"}>{title}</h2>
      {text && <p className="lead-text" data-build="text">{text}</p>}
    </div>
  );
}
