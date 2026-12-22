"use client";
import { Children, useId, useRef, useState } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/cn";

/*
  "How we work" as a clock (styles/process.css). Each step sits on the dial
  like an hour mark. Clicking a number, Previous / Next or the arrow keys
  turns the hand to that step and shows it next to the dial. Clicks and Next
  turn the hand forward, like time; Previous turns it back.
  Every step stays in the page (for search engines); only the active one is
  shown. Children: one <ProcessStep> per step.

  Usage: <ProcessClock><ProcessStep number="01" title="Audit" text="..." /></ProcessClock>
*/
const pad = (number) => String(number).padStart(2, "0");

export default function ProcessClock({ children }) {
  const steps = Children.toArray(children);
  const count = steps.length;
  const stepAngle = 360 / count;
  const id = useId();
  const tabs = useRef([]);
  const [active, setActive] = useState(0);
  const [angle, setAngle] = useState(0);

  const goTo = (index, direction = 1, focus = false) => {
    const target = (index + count) % count;
    let turn = (((target - active) % count) + count) % count;
    if (direction < 0 && turn) turn -= count;
    setAngle(angle + turn * stepAngle);
    setActive(target);
    if (focus) tabs.current[target]?.focus();
  };

  const onKeyDown = (event) => {
    const moves = {
      ArrowRight: [active + 1, 1],
      ArrowDown: [active + 1, 1],
      ArrowLeft: [active - 1, -1],
      ArrowUp: [active - 1, -1],
      Home: [0, -1],
      End: [count - 1, 1],
    };
    const move = moves[event.key];
    if (!move) return;
    event.preventDefault();
    goTo(move[0], move[1], true);
  };

  return (
    <div className="process-clock">
      <div className="process-dial neu-raised-lg" data-build="card">
        <div className="process-face neu-inset">
          <span className="process-sweep" style={{ "--sweep": `${active * stepAngle}deg` }} aria-hidden="true" />
          <span className="process-hand" style={{ rotate: `${angle}deg` }} aria-hidden="true" />
          <span className="process-cap neu-raised-sm" aria-hidden="true" />
          <div role="tablist" aria-label="Steps" className="process-marks" onKeyDown={onKeyDown}>
            {steps.map((_, index) => (
              <button
                key={index}
                ref={(el) => {
                  tabs.current[index] = el;
                }}
                type="button"
                role="tab"
                id={`${id}-tab-${index}`}
                aria-controls={`${id}-panel-${index}`}
                aria-selected={index === active}
                aria-label={`Step ${index + 1} of ${count}`}
                tabIndex={index === active ? 0 : -1}
                className={cn("process-mark", index === active ? "process-mark-active neu-inset-sm" : "neu-raised-sm")}
                style={{ "--angle": `${index * stepAngle}deg` }}
                onClick={() => goTo(index)}
              >
                {pad(index + 1)}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div data-build="card">
        <div className="process-panels">
          {steps.map((step, index) => (
            <div
              key={index}
              role="tabpanel"
              id={`${id}-panel-${index}`}
              aria-labelledby={`${id}-tab-${index}`}
              inert={index !== active}
              className={cn("process-panel card neu-raised", index === active && "is-active")}
            >
              {step}
            </div>
          ))}
        </div>
        <div className="process-controls">
          <button type="button" className="process-arrow neu-raised-sm" aria-label="Previous step" onClick={() => goTo(active - 1, -1)}>
            <Icon name="arrow-right" className="process-arrow-back" />
          </button>
          <button type="button" className="process-arrow neu-raised-sm" aria-label="Next step" onClick={() => goTo(active + 1)}>
            <Icon name="arrow-right" />
          </button>
          <p className="process-count" aria-live="polite">
            {pad(active + 1)} <span className="text-muted">/ {pad(count)}</span>
          </p>
        </div>
      </div>
    </div>
  );
}
