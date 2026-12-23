"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, MOTION_OK, getHeaderHeight } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  A camera pan: pins its content below the header and slides one wide wall
  to the left while the page scrolls, so the view seems to turn to the
  right; at the end of the wall the normal scroll goes on
  (styles/hscroll.css). The window around the wall clips it, so the page
  never scrolls sideways.
  Mark the children:
    data-hscroll-track  the wide wall that moves
    data-hscroll-item   an item on the wall: while the camera reaches it,
                        its icon strokes draw and its [data-reveal] parts
                        fade in by the time half of it is on screen;
                        once it is fully on screen it is lit
                        (.is-lit). All of it follows the scroll both ways.
  Only on desktop (lg): phones and tablets, and reduced motion, get the
  plain layout and nothing is pinned. Only transform and opacity change
  while scrolling (plus the icon strokes); nothing moves up or down, so the
  pan reads as one steady sideways move.

  Usage:
    <HorizontalScroll>
      <div className="hscroll-viewport">
        <div className="hscroll-scene" data-hscroll-track>
          <article data-hscroll-item><h3 data-reveal>Title</h3></article>
        </div>
      </div>
    </HorizontalScroll>
*/
const REVEAL_STAGGER = 0.15;
// The pan needs a wide screen; the same query as the pan look in hscroll.css.
const PAN_QUERY = `${MOTION_OK} and (min-width: 1024px)`;

export default function HorizontalScroll({ className, children }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(PAN_QUERY, () => {
      const rootEl = root.current;
      const track = rootEl.querySelector("[data-hscroll-track]");
      // The wall is as wide as its content (width: max-content in CSS).
      const distance = () => Math.max(0, track.offsetWidth - track.parentElement.clientWidth);

      // Linear, so the items' triggers can follow it (containerAnimation).
      const pan = gsap.to(track, {
        x: () => -distance(),
        ease: "none",
        scrollTrigger: {
          trigger: rootEl,
          start: () => `top ${getHeaderHeight()}`,
          end: () => `+=${distance()}`,
          pin: true,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });

      rootEl.querySelectorAll("[data-hscroll-item]").forEach((item) => {
        const reveal = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: item, containerAnimation: pan, start: "left right", end: "center right", scrub: true },
        });
        const strokes = item.querySelectorAll(".icon path");
        if (strokes.length) reveal.fromTo(strokes, { strokeDashoffset: 1 }, { strokeDashoffset: 0, stagger: REVEAL_STAGGER }, 0);
        reveal.fromTo(item.querySelectorAll("[data-reveal]"), { opacity: 0 }, { opacity: 1, stagger: REVEAL_STAGGER }, 0);

        ScrollTrigger.create({
          trigger: item,
          containerAnimation: pan,
          start: "right right",
          onEnter: () => item.classList.add("is-lit"),
          onLeaveBack: () => item.classList.remove("is-lit"),
        });
      });

      // A keyboard user tabbing into the wall (the intro button) is taken to
      // the start of the pan, where that part is on screen.
      const onFocus = (event) => {
        if (track.contains(event.target)) window.scrollTo(0, pan.scrollTrigger.start);
      };
      rootEl.addEventListener("focusin", onFocus);

      return () => {
        rootEl.removeEventListener("focusin", onFocus);
        rootEl.querySelectorAll(".is-lit").forEach((el) => el.classList.remove("is-lit"));
      };
    });
  }, { scope: root });

  return (
    <div ref={root} className={cn("hscroll", className)}>
      {children}
    </div>
  );
}
