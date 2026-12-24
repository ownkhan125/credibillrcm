"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollSmoother, ScrollTrigger, MOTION_OK, getHeaderHeight } from "@/lib/gsap";

/*
  Smooth scroll wrapper (ScrollSmoother). The fixed header stays OUTSIDE it.
  Elements inside may use data-speed="0.9" for soft parallax.
  Only runs when the visitor has not asked for reduced motion.
  Links to a part of the same page (href="#audit-form") glide there and
  stop below the fixed header; the browser jump would miss the target,
  because the smoother moves the page with transforms.

  Usage (app/layout.js):
    <Header />
    <SmoothScroll><main>...</main><Footer /></SmoothScroll>
*/
const SMOOTHNESS = 1;

export default function SmoothScroll({ children }) {
  const wrapper = useRef(null);
  const content = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_OK, () => {
      const smoother = ScrollSmoother.create({
        wrapper: wrapper.current,
        content: content.current,
        smooth: SMOOTHNESS,
        effects: true,
      });
      ScrollTrigger.refresh();

      // Capture phase, so the jump is replaced before the link handles it.
      const onClick = (event) => {
        const link = event.target.closest?.("a[href^=\"#\"]");
        const target = link && document.getElementById(link.getAttribute("href").slice(1));
        if (!target) return;
        event.preventDefault();
        event.stopPropagation();
        smoother.scrollTo(target, true, `top ${getHeaderHeight()}px`);
        history.pushState(null, "", link.getAttribute("href"));
      };
      document.addEventListener("click", onClick, true);
      return () => {
        document.removeEventListener("click", onClick, true);
        smoother.kill();
      };
    });
  });

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content" ref={content}>{children}</div>
    </div>
  );
}
