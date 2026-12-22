"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  How a whole section enters the screen while scrolling (scrubbed).
  - "rise":  starts a little smaller and lower, then grows and settles into
             place, like a camera moving down a wall.
  - "paint": a dark section is painted in from left to right with a brush edge.
  - "none":  no entrance (first section on the page).
  Every section is its own GPU layer (class "entrance", styles/animations.css),
  so its shadows are drawn once and scrolling only moves layers. "paint" slides
  a page-colored cover with a brush edge off the section.
  The "before" looks live in styles/animations.css.

  Usage: <SectionEntrance type="paint" as="footer" className="panel">...</SectionEntrance>
*/
const SCRUB_START = "top bottom";
const SCRUB_END = "top 60%";
const RISE_SCALE = 0.96;
const RISE_Y = 64;

export default function SectionEntrance({ type = "rise", as: Tag = "section", className, children, ...props }) {
  const root = useRef(null);
  const cover = useRef(null);

  useGSAP(() => {
    if (type === "none") return;
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const scrollTrigger = {
        trigger: root.current,
        start: SCRUB_START,
        end: SCRUB_END,
        scrub: true,
      };

      if (type === "paint") {
        gsap.fromTo(cover.current, { xPercent: 0 }, { xPercent: 100, ease: "none", force3D: true, scrollTrigger });
        return;
      }
      gsap.fromTo(
        root.current,
        { scale: RISE_SCALE, y: RISE_Y },
        { scale: 1, y: 0, ease: "none", scrollTrigger },
      );
    });
  }, { scope: root });

  return (
    <Tag ref={root} className={cn("entrance", type !== "none" && `entrance-${type}`, className)} {...props}>
      {children}
      {type === "paint" && <span ref={cover} className="paint-cover" aria-hidden="true" />}
    </Tag>
  );
}
