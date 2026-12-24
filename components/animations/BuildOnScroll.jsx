"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollTrigger, SplitText, MOTION_OK, queueRefresh } from "@/lib/gsap";
import { whenIdle } from "@/lib/whenIdle";
import { cn } from "@/lib/cn";

/*
  Builds its children that carry a data-build attribute, each one on its own
  when it scrolls into view. Sections only mark elements:
    data-build="text"   text is brushed in line by line, left to right
    data-build="spotlight"  headings: a soft light sweeps across each line,
                        left to right, and the dim text behind it lights up.
                        It follows the scroll both ways (with `priority`,
                        for the first screen, it plays once on load)
    data-build="card"   a card fades in and rises into place
    data-build="draw"   an SVG path (pathLength="1") draws its own stroke
    data-build="bar"    a bar fill slides in from the left inside its
                        clipped track (only transform, so it stays smooth)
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
const FAST_FINISH = 4; // time scale for parts that speed up at FINISH

// Spotlight: scrubbed from START to SPOT_END. Each line takes one unit of
// the timeline and the next starts SPOT_STEP later, so lines overlap a little.
// On the first screen (priority) a line takes SPOT_PLAY_SECONDS.
const SPOT_END = "top 60%";
const SPOT_STEP = 0.7;
const SPOT_PLAY_SECONDS = 1.4;

const TEXT_HIDDEN = "inset(-0.3em 100% -0.3em -0.15em)";
const TEXT_SHOWN = "inset(-0.3em -0.15em -0.3em -0.15em)";

// "from" matches the CSS "before" look in styles/animations.css.
const OTHER_BUILDS = {
  card: { from: { opacity: 0, y: 32 }, to: { opacity: 1, y: 0, duration: DURATION, ease: "power3.out" } },
  fill: { from: { opacity: 0, y: 14 }, to: { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" } },
  // A bar that is still filling at FINISH speeds up instead of jumping, so it never jerks.
  bar: { from: { x: 0, xPercent: -100 }, to: { x: 0, xPercent: 0, duration: 1, ease: "power2.out" }, finishFast: true },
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

// Spotlight sweep on a heading. The line mask (styles/animations.css) is
// 250% wide: at 100% only its dim end covers the line, at 0% only its lit
// end, so its soft edge (the light front) crosses the line from -25% to 125%
// of the line width. A glow behind the text follows that front.
function buildSpotlight(el, priority, cleanups) {
  let glows = [];
  SplitText.create(el, {
    type: "lines",
    linesClass: "spotlight-line",
    autoSplit: true,
    onSplit(self) {
      glows.forEach((glow) => glow.remove());
      el.dataset.split = "";
      const centered = getComputedStyle(el).textAlign === "center";
      gsap.set(self.lines, { width: "fit-content", marginInline: centered ? "auto" : 0 });

      // While the sweep runs, each line gets its own GPU layer, so redrawing
      // its mask does not redraw the whole section.
      const layer = (on) => gsap.set(self.lines, { willChange: on ? "transform" : "auto" });
      const timeline = gsap.timeline({
        defaults: { ease: priority ? "power1.inOut" : "none", duration: 1 },
        scrollTrigger: priority
          ? { trigger: el, start: START }
          : { trigger: el, start: START, end: SPOT_END, scrub: true, onToggle: (self) => layer(self.isActive) },
      });
      glows = self.lines.map((line, index) => {
        const glow = document.createElement("span");
        glow.className = "spotlight-glow";
        glow.setAttribute("aria-hidden", "true");
        el.append(glow);
        const width = line.offsetWidth;
        const half = glow.offsetWidth / 2;
        const at = index * SPOT_STEP;
        gsap.set(glow, { y: line.offsetTop + line.offsetHeight / 2 - glow.offsetHeight / 2 });
        timeline
          .fromTo(line, { maskPosition: "100% 0%" }, { maskPosition: "0% 0%" }, at)
          .fromTo(
            glow,
            { x: line.offsetLeft - width * 0.25 - half },
            { x: line.offsetLeft + width * 1.25 - half },
            at,
          )
          .fromTo(glow, { opacity: 0 }, { opacity: 1, duration: 0.2 }, at)
          .to(glow, { opacity: 0, duration: 0.25 }, at + 0.75);
        return glow;
      });
      if (priority) timeline.timeScale(1 / SPOT_PLAY_SECONDS);
      return timeline;
    },
  });
  cleanups.push(() => {
    glows.forEach((glow) => glow.remove());
    delete el.dataset.split;
  });
}

// Parts that enter in the same frame start one after another. cancel()
// drops the starts still waiting, so nothing plays after a cleanup.
function createStarter() {
  let queue = [];
  let cancelled = false;
  const calls = [];
  const start = (play) => {
    queue.push(play);
    if (queue.length > 1) return;
    requestAnimationFrame(() => {
      if (!cancelled) queue.forEach((next, index) => calls.push(gsap.delayedCall(index * STAGGER, next)));
      queue = [];
    });
  };
  start.cancel = () => {
    cancelled = true;
    calls.forEach((call) => call.kill());
  };
  return start;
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
      const cleanups = [];
      const cancel = schedule(() => {
        context.add(() => {
          root.current.querySelectorAll("[data-build]").forEach((el) => {
            const type = el.dataset.build;
            if (type === "spotlight") {
              buildSpotlight(el, priority, cleanups);
              return;
            }
            const state = { started: false, done: false };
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
                const anim = getAnim();
                if (state.started && OTHER_BUILDS[type]?.finishFast) anim?.timeScale(FAST_FINISH);
                else anim?.progress(1);
                self.kill();
              },
            });
          });
          // Every BuildOnScroll asks; the calls merge into one page measure.
          queueRefresh();
        });
      });
      return () => {
        cancel();
        start.cancel();
        cleanups.forEach((cleanup) => cleanup());
      };
    });
  }, { scope: root });

  return <div ref={root} className={cn("build-root", className)}>{children}</div>;
}
