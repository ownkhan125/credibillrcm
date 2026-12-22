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

export { gsap, ScrollTrigger, ScrollSmoother, SplitText, useGSAP };
