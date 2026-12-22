"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Soft lights that run down the pinstripes of a wall now and then
  (styles/hero.css). The stripe gap is read from the --stripe-gap CSS
  variable, so the lights always sit on a stripe.
  Only transform and opacity change. The lights pause while the page is
  scrolling and when the wall is off screen. With reduced motion there are
  no lights.
  Props: className (the wall layer it fills); other props such as
  data-depth are passed to the root.

  Usage: <StripeGlints className="hero-layer" data-depth="6" />
*/
const RUN_SECONDS = 2.8;
const FADE_SECONDS = 0.6;
// Where a light starts and how far it runs, as parts of the wall height:
// it always ends before the wall fades out at the bottom.
const RUN_START_MAX = 0.3;
const RUN_LENGTH = 0.45;
const WAIT_MIN = 1.2;
const WAIT_MAX = 3;
const FIRST_WAIT = 1.5;
const SCROLL_IDLE_MS = 150;

function remToPx(value) {
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return parseFloat(value) * (value.trim().endsWith("rem") ? rem : 1);
}

export default function StripeGlints({ className, ...props }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const el = root.current;
      const glints = gsap.utils.toArray(".stripe-glint", el);
      const free = [...glints];
      const running = new Set();
      let next;
      let gap = 0;
      let width = 0;
      let height = 0;

      const measure = () => {
        gap = remToPx(getComputedStyle(el).getPropertyValue("--stripe-gap"));
        width = el.clientWidth;
        height = el.clientHeight;
      };
      measure();
      const resizeObserver = new ResizeObserver(measure);
      resizeObserver.observe(el);

      // One light runs part of the way down a random stripe, then the next
      // one is planned after a short random wait.
      const launch = () => {
        const glint = free.shift();
        const stripes = Math.floor(width / gap);
        if (glint && stripes > 2) {
          const from = gsap.utils.random(0, height * RUN_START_MAX);
          const run = gsap.timeline({
            onComplete: () => {
              running.delete(run);
              free.push(glint);
            },
          });
          run
            .set(glint, { x: gsap.utils.random(1, stripes - 1, 1) * gap - 1, y: from, opacity: 0 })
            .to(glint, { y: from + height * RUN_LENGTH, duration: RUN_SECONDS, ease: "power1.inOut" })
            .to(glint, { opacity: 1, duration: FADE_SECONDS }, 0)
            .to(glint, { opacity: 0, duration: FADE_SECONDS }, RUN_SECONDS - FADE_SECONDS);
          running.add(run);
        }
        next = gsap.delayedCall(gsap.utils.random(WAIT_MIN, WAIT_MAX), launch);
        if (!playing()) next.pause();
      };

      let visible = false;
      let scrolling = false;
      let scrollTimer;
      const playing = () => visible && !scrolling;
      const update = () => {
        const play = playing();
        [...running, next].forEach((anim) => (play ? anim.resume() : anim.pause()));
      };

      next = gsap.delayedCall(FIRST_WAIT, launch).pause();

      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      observer.observe(el);

      const onScroll = () => {
        scrolling = true;
        update();
        window.clearTimeout(scrollTimer);
        scrollTimer = window.setTimeout(() => {
          scrolling = false;
          update();
        }, SCROLL_IDLE_MS);
      };
      window.addEventListener("scroll", onScroll, { passive: true });

      return () => {
        observer.disconnect();
        resizeObserver.disconnect();
        window.removeEventListener("scroll", onScroll);
        window.clearTimeout(scrollTimer);
        running.forEach((run) => run.kill());
        next.kill();
        gsap.set(glints, { clearProps: "transform,opacity" });
      };
    });
  }, { scope: root });

  return (
    <div ref={root} className={className} {...props}>
      <span className="stripe-glint" />
      <span className="stripe-glint" />
      <span className="stripe-glint stripe-glint-green" />
    </div>
  );
}
