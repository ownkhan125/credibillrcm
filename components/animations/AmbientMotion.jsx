"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { ScrollSmoother } from "@/lib/gsap";

/*
  Switches the endless CSS animations of the wall trim (styles/wall.css) on
  and off, so they never compete with scrolling:
  - data-awake on a .panel or the footer while it is on screen;
  - data-scrolling on <html> while the page scrolls, including the glide of
    the smooth scroll after the wheel stops.
  The CSS only runs the lights in an awake panel when the page is not
  scrolling. Marquee and StripeGlints read the same flag (lib/watchScrolling.js). Renders nothing. Placed once in app/layout.js.

  Usage: <AmbientMotion />
*/
const SCROLL_IDLE_MS = 150;

// True while ScrollSmoother is still gliding toward the scroll position.
function isGliding() {
  const smoother = ScrollSmoother.get();
  // scrollTop() is where the smoothed content is now; it also works on touch
  // screens, where the smoother does not smooth and moves nothing itself.
  return Boolean(smoother) && Math.abs(smoother.scrollTop() - window.scrollY) > 1;
}

export default function AmbientMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.toggleAttribute("data-awake", entry.isIntersecting));
    });
    document.querySelectorAll(".panel, .site-footer").forEach((panel) => observer.observe(panel));

    const root = document.documentElement;
    let scrollTimer;
    const settle = () => {
      if (isGliding()) scrollTimer = window.setTimeout(settle, SCROLL_IDLE_MS);
      else root.removeAttribute("data-scrolling");
    };
    const onScroll = () => {
      if (!root.hasAttribute("data-scrolling")) root.setAttribute("data-scrolling", "");
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(settle, SCROLL_IDLE_MS);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimer);
      root.removeAttribute("data-scrolling");
    };
  }, [pathname]);

  return null;
}
