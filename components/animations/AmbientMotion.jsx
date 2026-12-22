"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

/*
  Switches the endless CSS animations of the wall trim (styles/wall.css) on
  and off, so they never compete with scrolling:
  - data-awake on a .panel or the footer while it is on screen;
  - data-scrolling on <html> while the page scrolls.
  The CSS only runs the lights in an awake panel when the page is not
  scrolling. Renders nothing. Placed once in app/layout.js.

  Usage: <AmbientMotion />
*/
const SCROLL_IDLE_MS = 150;

export default function AmbientMotion() {
  const pathname = usePathname();

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => entry.target.toggleAttribute("data-awake", entry.isIntersecting));
    });
    document.querySelectorAll(".panel, .site-footer").forEach((panel) => observer.observe(panel));

    const root = document.documentElement;
    let scrollTimer;
    const onScroll = () => {
      root.setAttribute("data-scrolling", "");
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => root.removeAttribute("data-scrolling"), SCROLL_IDLE_MS);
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
