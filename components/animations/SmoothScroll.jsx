"use client";
import { useRef } from "react";
import { gsap, useGSAP, ScrollSmoother, ScrollTrigger, MOTION_OK } from "@/lib/gsap";

/*
  Smooth scroll wrapper (ScrollSmoother). The fixed header stays OUTSIDE it.
  Elements inside may use data-speed="0.9" for soft parallax.
  Only runs when the visitor has not asked for reduced motion.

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
      return () => smoother.kill();
    });
  });

  return (
    <div id="smooth-wrapper" ref={wrapper}>
      <div id="smooth-content" ref={content}>{children}</div>
    </div>
  );
}
