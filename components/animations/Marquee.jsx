"use client";
import { useEffect, useRef } from "react";
import { cn } from "@/lib/cn";
import { watchScrolling } from "@/lib/watchScrolling";

/*
  Endless horizontal strip (styles/animations.css). The children are shown
  twice so the loop is seamless. It pauses when off screen and while the
  page is scrolling, so it never competes with scroll animations.
  With reduced motion it is a still, wrapping row.

  Usage: <Marquee><span>One</span><span>Two</span></Marquee>
*/
export default function Marquee({ className, children }) {
  const root = useRef(null);

  useEffect(() => {
    const el = root.current;
    let visible = false;
    let scrolling = false;

    const update = () => el.classList.toggle("is-paused", !visible || scrolling);

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      update();
    });
    observer.observe(el);

    const stopWatching = watchScrolling((now) => {
      scrolling = now;
      update();
    });

    return () => {
      observer.disconnect();
      stopWatching();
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
