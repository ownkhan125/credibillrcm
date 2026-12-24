/* lib/gsap.js – GSAP setup for the whole site. Import GSAP only from here. */
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP, ScrollTrigger, ScrollSmoother, SplitText);

// Animations only run when the visitor has not asked for reduced motion.
export const MOTION_OK = "(prefers-reduced-motion: no-preference)";

// Height of the fixed header, read from --header-height, so pins start below it.
export function getHeaderHeight() {
  const value = getComputedStyle(document.documentElement).getPropertyValue("--header-height");
  const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
  return parseFloat(value) * (value.trim().endsWith("rem") ? rem : 1) || 0;
}

// Measures every scroll trigger again, once, shortly after the last call.
// Call it after content changes height (a build, a filter), so many calls
// in a row measure the page only once.
let refreshCall;
export function queueRefresh() {
  refreshCall?.kill();
  refreshCall = gsap.delayedCall(0.2, () => ScrollTrigger.refresh());
}

// Measures again only the scroll triggers below `element`, after it changed
// height in place (an accordion). A full refresh would also reset every
// section on screen for a frame, which shows as a blink. No pinned section
// may sit below such an element.
export function refreshBelow(element) {
  ScrollTrigger.getAll().forEach((trigger) => {
    const target = trigger.trigger;
    if (!target || element.contains(target)) return;
    if (element.compareDocumentPosition(target) & Node.DOCUMENT_POSITION_FOLLOWING) trigger.refresh();
  });
}

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, useGSAP };
