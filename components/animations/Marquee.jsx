"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";

/*
  Endless horizontal strip (styles/animations.css). The children are shown
  twice so the loop is seamless. It pauses when off screen and while the
  page is scrolling, so it never competes with scroll animations.
  With reduced motion it is a still, wrapping row.

  Usage: <Marquee><span>One</span><span>Two</span></Marquee>
*/
const SCROLL_IDLE_MS = 150;

export default function Marquee({ className, children }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    let visible = false;
    let scrolling = false;
    let scrollTimer;

    const update = () => el.classList.toggle("is-paused", !visible || scrolling);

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
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(scrollTimer);
    };
  }, []);

  return (
    <div ref={root} className={cn("marquee is-paused", className)}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden="true">{children}</div>
      </div>
    </div>
  );
}
