import { Children } from "react";
import { cn } from "@/lib/cn";

/*
  Numbered steps on a pressed-in track, from styles/timeline.css. A gold line
  draws itself along the track: down the steps on phones and tablets, across
  them on desktop, where every step gets an equal column. Holds
  <TimelineStep> children.

  Usage:
    <Timeline>
      <TimelineStep number="01" badge="Day 0" title="Sign up" text="..." />
    </Timeline>
*/
export default function Timeline({ className, children }) {
  return (
    <div className={cn("timeline", className)} style={{ "--timeline-steps": Children.count(children) }}>
      <span className="timeline-track neu-inset-sm" aria-hidden="true">
        <svg className="timeline-line timeline-line-down" viewBox="0 0 10 100" preserveAspectRatio="none">
          <path d="M5 0V100" pathLength="1" vectorEffect="non-scaling-stroke" data-build="draw" />
        </svg>
        <svg className="timeline-line timeline-line-across" viewBox="0 0 100 10" preserveAspectRatio="none">
          <path d="M0 5H100" pathLength="1" vectorEffect="non-scaling-stroke" data-build="draw" />
        </svg>
      </span>
      <ol className="timeline-steps">{children}</ol>
    </div>
  );
}
