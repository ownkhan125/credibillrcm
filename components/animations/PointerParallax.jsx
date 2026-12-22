"use client";
import { useRef } from "react";
import { gsap, useGSAP, MOTION_OK } from "@/lib/gsap";

/*
  Decorative background layers that drift with the mouse, for depth.
  Sections only mark the layers: data-depth="24" moves a layer up to 24px
  against the cursor. Bigger numbers feel closer to the visitor.
  Runs only with a mouse and motion allowed, and listens only while the
  layers are on screen. Only transforms change, so it stays cheap.
  The whole block is hidden from screen readers.

  Usage:
    <PointerParallax className="hero-backdrop">
      <div data-depth="12">...</div>
    </PointerParallax>
*/
const MOTION_AND_MOUSE = `${MOTION_OK} and (pointer: fine)`;
const DRIFT = { duration: 1.4, ease: "power3.out" };

export default function PointerParallax({ className, children }) {
  const root = useRef(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION_AND_MOUSE, () => {
      const el = root.current;
      const layers = gsap.utils.toArray("[data-depth]", el).map((layer) => ({
        depth: Number(layer.dataset.depth) || 0,
        x: gsap.quickTo(layer, "x", DRIFT),
        y: gsap.quickTo(layer, "y", DRIFT),
      }));

      // Moves are batched to one update per frame.
      let frame = 0;
      let pointerX = 0;
      let pointerY = 0;
      const update = () => {
        frame = 0;
        const nx = (pointerX / window.innerWidth) * 2 - 1;
        const ny = (pointerY / window.innerHeight) * 2 - 1;
        layers.forEach((layer) => {
          layer.x(-nx * layer.depth);
          layer.y(-ny * layer.depth);
        });
      };
      const onMove = (event) => {
        pointerX = event.clientX;
        pointerY = event.clientY;
        if (!frame) frame = requestAnimationFrame(update);
      };

      // Layers settle back when the mouse leaves the window.
      const onLeave = () => {
        layers.forEach((layer) => {
          layer.x(0);
          layer.y(0);
        });
      };

      let listening = false;
      const observer = new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting === listening) return;
        listening = entry.isIntersecting;
        if (listening) window.addEventListener("pointermove", onMove, { passive: true });
        else window.removeEventListener("pointermove", onMove);
      });
      observer.observe(el);
      document.documentElement.addEventListener("pointerleave", onLeave);

      return () => {
        observer.disconnect();
        window.removeEventListener("pointermove", onMove);
        document.documentElement.removeEventListener("pointerleave", onLeave);
        cancelAnimationFrame(frame);
      };
    });
  }, { scope: root });

  return (
    <div ref={root} className={className} aria-hidden="true">
      {children}
    </div>
  );
}
