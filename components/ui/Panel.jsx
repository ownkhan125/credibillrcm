import { cn } from "@/lib/cn";
import SectionEntrance from "@/components/animations/SectionEntrance";
import BuildOnScroll from "@/components/animations/BuildOnScroll";

/*
  Root of every page section, from styles/panels.css.
  Tones: "light" (default), "inverse" (dark green neumorphism).
  The inverse tone remaps colors and shadows, so everything inside adapts.
  Motion is built in:
  - entrance: "rise" (light default), "paint" (inverse default) or "none".
  - every child with data-build is built on scroll (see BuildOnScroll).
  - priority: build at once (only for the first section on a page).
  - trim: wall trim behind the content (side rails with running lights and
    soft corner glow, styles/wall.css). On by default.

  Usage:
    <Panel id="pricing">...</Panel>
    <Panel tone="inverse">...</Panel>
    <Panel id="hero" entrance="none" priority trim={false}>...</Panel>
*/
const toneClasses = { light: "", inverse: "panel-inverse" };

export default function Panel({ id, tone = "light", entrance, priority = false, trim = true, className, children }) {
  const type = entrance ?? (tone === "inverse" ? "paint" : "rise");

  return (
    <SectionEntrance id={id} type={type} className={cn("panel", toneClasses[tone], className)}>
      {trim && (
        <span className="wall-trim" aria-hidden="true">
          <span className="wall-rail wall-rail-left">
            <span className="wall-light-track">
              <span className="wall-light" />
            </span>
          </span>
          <span className="wall-rail wall-rail-right">
            <span className="wall-light-track">
              <span className="wall-light" />
            </span>
          </span>
        </span>
      )}
      <BuildOnScroll priority={priority}>{children}</BuildOnScroll>
    </SectionEntrance>
  );
}
