"use client";
import { useId, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";
import { refreshBelow } from "@/lib/gsap";

/*
  One question of an accordion (FAQ), from styles/accordion.css.
  Raised when closed, pressed in when open. Height animates with Motion.
  Other props (such as data-build) go to the wrapper.

  Usage:
    <AccordionItem question="How fast do you start?">
      Day-to-day billing starts the same day you sign.
    </AccordionItem>
*/
const OPEN_TRANSITION = { duration: 0.35, ease: [0.4, 0, 0.2, 1] };

export default function AccordionItem({ question, className, children, ...props }) {
  const [open, setOpen] = useState(false);
  const item = useRef(null);
  // The page height changed: measure only the scroll triggers below again.
  const measureBelow = () => refreshBelow(item.current);
  const id = useId();
  const buttonId = `${id}-button`;
  const panelId = `${id}-panel`;

  return (
    <div ref={item} className={cn("accordion-item neu-press", open && "is-pressed", className)} {...props}>
      <h3>
        <button
          id={buttonId}
          type="button"
          className="accordion-trigger"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((value) => !value)}
        >
          <span className="heading-5">{question}</span>
          <span className={cn("accordion-icon neu-raised-sm", open && "is-open")}>
            <Icon name="chevron-down" size={18} />
          </span>
        </button>
      </h3>
      <AnimatePresence initial={false} onExitComplete={measureBelow}>
        {open && (
          <motion.div
            id={panelId}
            role="region"
            aria-labelledby={buttonId}
            className="accordion-panel"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={OPEN_TRANSITION}
            onAnimationComplete={measureBelow}
          >
            <p className="body-text accordion-answer">{children}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
