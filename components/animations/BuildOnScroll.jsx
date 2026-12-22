"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, MOTION_OK } from "@/lib/gsap";
import { whenIdle } from "@/lib/whenIdle";
import { cn } from "@/lib/cn";

/*
  Builds its children that carry a data-build attribute, each one on its own
  when it scrolls into view. Sections only mark elements:
    data-build="text"   text is brushed in line by line, left to right
    data-build="card"   a card fades in and rises into place
    data-build="line"   a line is drawn from left to right
    data-build="draw"   an SVG path (pathLength="1") draws its own stroke
    data-build="icon"   an <Icon> draws its strokes one after another
    data-build="fill"   small parts (pills, buttons, icons) slide in
    data-build="pop"    numbers pop up
  Parts that start together are staggered, so a row of cards builds left to right.
  Cards, lines and small parts only change transform and opacity (GPU), so
  scrolling stays smooth.
  An element with data-build must be inside this wrapper, otherwise it stays hidden.
  The "before" looks live in styles/animations.css.
  `priority` builds as soon as fonts are ready instead of waiting for an idle
  moment: use it only for the first screen (the hero).

  Usage: <BuildOnScroll><h2 data-build="text">Title</h2></BuildOnScroll>
*/
const START = "top 95%";
const FINISH = "top 70%"; // a fast scroller never sees half-built parts
const DURATION = 0.5;
const STAGGER = 0.05;

const TEXT_HIDDEN = "inset(-0.3em 100% -0.3em -0.15em)";
const TEXT_SHOWN = "inset(-0.3em -0.15em -0.3em -0.15em)";

// "from" matches the CSS "before" look in styles/animations.css.
const OTHER_BUILDS = {
  card: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0, duration: DURATION, ease: "power3.out" } },
  line: { from: { scaleX: 0 }, to: { scaleX: 1, duration: 0.8, ease: "power2.inOut" } },
  fill: { from: { opacity: 0, y: 14 }, to: { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" } },
  draw: { from: { strokeDashoffset: 1 }, to: { strokeDashoffset: 0, duration: 1.2, ease: "power2.inOut" } },
  icon: {
    targets: (el) => el.querySelectorAll("path"),
    from: { strokeDashoffset: 1 },
    to: { strokeDashoffset: 0, duration: 0.9, stagger: 0.12, ease: "power2.inOut" },
  },
  pop: { from: { opacity: 0, scale: 0.6 }, to: { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(2)" } },
};

// Starts a paused tween once (end, then start) without events, so GSAP reads
// and parses the element now, in idle time, not later while the page scrolls.
function prepare(anim) {
  return anim.progress(1, true).progress(0, true);
}

function buildText(el, state) {
  let anim;
  SplitText.create(el, {
    type: "lines",
    linesClass: "build-line",
    autoSplit: true,
    onSplit(self) {
      gsap.set(el, { clipPath: "none" });
      anim = prepare(
        gsap.fromTo(
          self.lines,
          { clipPath: TEXT_HIDDEN },
          { clipPath: TEXT_SHOWN, duration: DURATION, stagger: STAGGER, ease: "power2.inOut", paused: true },
        ),
      );
      if (state.done) anim.progress(1);
      else if (state.started) anim.play();
      return anim;
    },
  });
  return () => anim;
}

function buildOther(el, type) {
  const build = OTHER_BUILDS[type];
  if (!build) return null;
  // When done, data-built switches the "before" look off (an attribute, not a
  // class, so React re-renders that change className keep it) and the inline styles
  // are removed, so hover effects (lift, shadow) work as normal.
  const anim = prepare(
    gsap.fromTo(build.targets ? build.targets(el) : el, build.from, {
      ...build.to,
      paused: true,
      onComplete: () => {
        el.dataset.built = "";
        el.style.removeProperty("transform");
        el.style.removeProperty("opacity");
      },
    }),
  );
  return () => anim;
}

// Parts that enter in the same frame start one after another.
function createStarter() {
  let queue = [];
  return (play) => {
    queue.push(play);
    if (queue.length > 1) return;
    requestAnimationFrame(() => {
      queue.forEach((start, index) => gsap.delayedCall(index * STAGGER, start));
      queue = [];
    });
  };
}

function whenFontsReady(callback) {
  let cancelled = false;
  document.fonts.ready.then(() => {
    if (!cancelled) callback();
  });
  return () => {
    cancelled = true;
  };
}

export default function BuildOnScroll({ priority = false, className, children }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, (context) => {
      const schedule = priority ? whenFontsReady : whenIdle;
      const start = createStarter();
      const cancel = schedule(() => {
        context.add(() => {
          root.current.querySelectorAll("[data-build]").forEach((el) => {
            const state = { started: false, done: false };
            const type = el.dataset.build;
            const getAnim = type === "text" ? buildText(el, state) : buildOther(el, type);
            if (!getAnim) return;

            // One trigger per part: it plays at START, jumps to the end at
            // FINISH, then removes itself.
            ScrollTrigger.create({
              trigger: el,
              start: START,
              end: FINISH,
              onEnter: () =>
                start(() => {
                  if (state.done) return;
                  state.started = true;
                  getAnim()?.play();
                }),
              onLeave: (self) => {
                state.done = true;
                getAnim()?.progress(1);
                self.kill();
              },
            });
          });
          ScrollTrigger.refresh();
        });
      });
      return cancel;
    });
  }, { scope: root });

  return <div ref={root} className={cn("build-root", className)}>{children}</div>;
}
