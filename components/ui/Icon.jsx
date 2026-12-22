import { cn } from "@/lib/cn";

/*
  Small line icons that take the current text color. Every stroke is one
  path with pathLength="1", so it can draw itself (styles/icons.css).
  Names:
    UI:        "check", "phone", "mail", "play", "arrow-right",
               "chevron-down", "menu", "close", "map-pin", "clock", "shield"
    Services:  "receipt", "code", "shield-check", "trending-up", "id-card",
               "user-check", "bar-chart", "headset"
    Reasons:   "stethoscope", "message", "route", "tag"
    Specialty: "brain", "heart-pulse", "droplet"
  Motion (the look lives in styles/icons.css):
    "none"  (default) still
    "draw"  the strokes draw again when the parent card, link or button is hovered
    "nudge" slides a little to the right on link or button hover (arrows)
    "ring"  wiggles like a ringing phone on link hover
  Add data-build="icon" (inside <BuildOnScroll>) to draw it when it scrolls
  into view. Decorative by default (aria-hidden); give the parent a label
  when needed.

  Usage:
    <Icon name="check" />
    <Icon name="receipt" size={24} motion="draw" data-build="icon" />
    <Icon name="arrow-right" size={18} motion="nudge" />
*/
const paths = {
  check: ["M20 6 9 17l-5-5"],
  phone: [
    "M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2Z",
  ],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z", "m22 7-10 6L2 7"],
  play: ["M7 4.5v15a1 1 0 0 0 1.5.9l12-7.5a1 1 0 0 0 0-1.8l-12-7.5A1 1 0 0 0 7 4.5Z"],
  "arrow-right": ["M5 12h14m-6-6 6 6-6 6"],
  "chevron-down": ["m6 9 6 6 6-6"],
  menu: ["M4 7h16M4 12h16M4 17h16"],
  close: ["M18 6 6 18M6 6l12 12"],
  "map-pin": ["M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z", "M9 10a3 3 0 1 0 6 0 3 3 0 1 0-6 0"],
  clock: ["M3 12a9 9 0 1 0 18 0 9 9 0 1 0-18 0", "M12 7v5l3 2"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z"],

  receipt: ["M5 3h14v18l-2.5-1.5L14 21l-2-1.5-2 1.5-2.5-1.5L5 21Z", "M9 8h6", "M9 12h6", "M9 16h3"],
  code: ["m16 18 6-6-6-6", "m8 6-6 6 6 6", "m14 4-4 16"],
  "shield-check": ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z", "m9 12 2 2 4-4"],
  "trending-up": ["M22 7 13.5 15.5l-5-5L2 17", "M16 7h6v6"],
  "id-card": [
    "M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z",
    "M7 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
    "M6 16c.8-1.2 1.8-1.8 3-1.8s2.2.6 3 1.8",
    "M15 9h4",
    "M15 13h4",
  ],
  "user-check": ["M5 8a4 4 0 1 0 8 0 4 4 0 1 0-8 0", "M2 21a7 7 0 0 1 12-4.9", "m16 19 2 2 4-4"],
  "bar-chart": ["M3 3v18h18", "M8 17v-5", "M13 17V8", "M18 17v-3"],
  headset: [
    "M3 18v-6a9 9 0 0 1 18 0v6",
    "M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z",
    "M3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3Z",
  ],

  stethoscope: [
    "M5 3H4a2 2 0 0 0-2 2v4a6 6 0 0 0 12 0V5a2 2 0 0 0-2-2h-1",
    "M8 15a6 6 0 0 0 12 0v-3",
    "M18 10a2 2 0 1 0 4 0 2 2 0 1 0-4 0",
  ],
  message: ["M21 12a8 8 0 0 1-11.6 7.1L3 21l1.9-6.4A8 8 0 1 1 21 12Z", "M8.5 10.5h7", "M8.5 13.5h4"],
  route: [
    "M3 19a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
    "M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15",
    "M15 5a3 3 0 1 0 6 0 3 3 0 1 0-6 0",
  ],
  tag: [
    "M12.6 2.6A2 2 0 0 0 11.2 2H4a2 2 0 0 0-2 2v7.2a2 2 0 0 0 .6 1.4l8.7 8.7a2.4 2.4 0 0 0 3.4 0l6.6-6.6a2.4 2.4 0 0 0 0-3.4Z",
    "M6.5 7.5a1 1 0 1 0 2 0 1 1 0 1 0-2 0",
  ],

  brain: [
    "M12 5a3 3 0 1 0-5.9.8A4 4 0 0 0 4 13a4 4 0 0 0 3 5.8A3 3 0 0 0 12 19Z",
    "M12 5a3 3 0 1 1 5.9.8A4 4 0 0 1 20 13a4 4 0 0 1-3 5.8A3 3 0 0 1 12 19Z",
    "M12 5v14",
  ],
  "heart-pulse": [
    "M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z",
    "M3.5 12H8l1.5-3 2.5 6 2-4 1 1h5",
  ],
  droplet: ["M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5S12.5 5.5 12 3c-.5 2.5-2 4.9-4 6.5S5 13 5 15a7 7 0 0 0 7 7Z", "M9 15a3 3 0 0 0 3 3"],
};

const motionClasses = { none: "", draw: "icon-draw", nudge: "icon-nudge", ring: "icon-ring" };

export default function Icon({ name, size = 20, motion = "none", className, ...props }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width={size}
      height={size}
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("icon", motionClasses[motion], className)}
      {...props}
    >
      {paths[name].map((d) => (
        <path key={d} d={d} pathLength="1" />
      ))}
    </svg>
  );
}
