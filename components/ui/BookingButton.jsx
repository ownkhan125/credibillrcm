"use client";
import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { ScrollSmoother } from "@/lib/gsap";
import { cn } from "@/lib/cn";

/*
  Button that opens the GoHighLevel booking calendar in a popup
  (styles/booking.css). The calendar link comes from BOOKING_CALENDAR_URL
  in lib/settings.js and is passed in as `src`. GoHighLevel's
  form_embed.js sizes the calendar to its content. If the calendar does
  not show within 15 seconds (or there is no link yet), the popup offers
  a new-tab link and the phone number instead.
  - `autoOpen` opens the popup by itself shortly after the page loads.
  Other props (variant, size, className) go to the <Button>.

  Usage: <BookingButton src={BOOKING_CALENDAR_URL} autoOpen>Book a 15-minute call</BookingButton>
*/
const EMBED_SCRIPT = "https://link.msgsndr.com/js/form_embed.js";
const AUTO_OPEN_MS = 800;
const LOAD_TIMEOUT_MS = 15_000;
// Options for iFrameResize, the sizing helper inside form_embed.js.
const RESIZE_OPTIONS = { log: false, checkOrigin: false, heightCalculationMethod: "offset", autoResize: true, sizeWidth: false, sizeHeight: true };

export default function BookingButton({ src, autoOpen = false, children, ...props }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!autoOpen) return;
    const timer = setTimeout(() => setOpen(true), AUTO_OPEN_MS);
    return () => clearTimeout(timer);
  }, [autoOpen]);

  return (
    <>
      <Button {...props} onClick={() => setOpen(true)}>{children}</Button>
      <BookingDialog src={src} open={open} onClose={() => setOpen(false)} />
    </>
  );
}

function BookingDialog({ src, open, onClose }) {
  const dialog = useRef(null);

  // While the popup is open the page behind it does not scroll.
  useEffect(() => {
    if (!open) return;
    const element = dialog.current;
    const smoother = ScrollSmoother.get();
    element.showModal();
    smoother?.paused(true);
    document.documentElement.classList.add("dialog-open");
    return () => {
      element.close();
      smoother?.paused(false);
      document.documentElement.classList.remove("dialog-open");
    };
  }, [open]);

  return (
    <dialog
      ref={dialog}
      className="booking-dialog neu-raised-lg"
      aria-labelledby="booking-title"
      onClose={onClose}
      onClick={(event) => event.target === event.currentTarget && onClose()}
    >
      {open && <BookingPanel src={src} onClose={onClose} />}
    </dialog>
  );
}

function BookingPanel({ src, onClose }) {
  const frame = useRef(null);
  const [script, setScript] = useState("loading");
  const [shown, setShown] = useState(false);
  const [late, setLate] = useState(!src);
  const resizer = script === "ready" && typeof window.iFrameResize === "function";

  useEffect(() => {
    const element = frame.current;
    if (!resizer || !element) return;
    window.iFrameResize({ ...RESIZE_OPTIONS, resizedCallback: () => setShown(true) }, element);
    return () => element.iFrameResizer?.removeListeners();
  }, [resizer]);

  useEffect(() => {
    if (shown || !src) return;
    const timer = setTimeout(() => setLate(true), LOAD_TIMEOUT_MS);
    return () => clearTimeout(timer);
  }, [shown, src]);

  return (
    <div className="booking-panel">
      <div className="booking-header">
        <h2 id="booking-title" className="heading-4">Book a call with a specialist</h2>
        <button type="button" className="booking-close neu-raised-sm" aria-label="Close" onClick={onClose}>
          <Icon name="close" size={18} />
        </button>
      </div>
      <div className={cn("booking-frame-box neu-inset-sm", !shown && "is-loading")}>
        {!shown && !late && <p className="small-text booking-frame-message">Loading calendar...</p>}
        {!shown && late && (
          <div className="booking-frame-message">
            <p className="small-text">The calendar didn’t load.</p>
            {src && (
              <a href={src} target="_blank" rel="noopener noreferrer" className="text-link">
                Open the calendar in a new tab
              </a>
            )}
            <p className="small-text">
              Or call us at <a href="tel:+14694981232" className="text-link">(469) 498-1232</a>.
            </p>
          </div>
        )}
        {src && script !== "loading" && (
          <iframe
            ref={frame}
            src={src}
            title="Book a 15-minute call with a Credibill RCM billing specialist"
            allow="payment"
            scrolling={resizer ? "no" : "auto"}
            className={cn("booking-frame", !resizer && "booking-frame-fixed")}
            onLoad={() => !resizer && setShown(true)}
          />
        )}
      </div>
      {src && <Script src={EMBED_SCRIPT} onReady={() => setScript("ready")} onError={() => setScript("failed")} />}
    </div>
  );
}
