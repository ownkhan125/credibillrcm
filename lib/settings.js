/*
  lib/settings.js – operating settings, set in .env.
  A missing or wrong value falls back to a safe default, so a typo never
  breaks the site. Restart (and rebuild) after a change.
*/
function positive(value, fallback) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : fallback;
}

export const FORM_LIMITS = {
  perVisitor: positive(process.env.FORM_LIMIT_PER_VISITOR, 5),
  perSite: positive(process.env.FORM_LIMIT_PER_SITE, 20),
  windowMs: positive(process.env.FORM_LIMIT_WINDOW_MINUTES, 10) * 60 * 1000,
};

// GoHighLevel booking calendar shown in the "Book a 15-minute call" popup.
// Only a LeadConnector booking link is used: the Content Security Policy in
// next.config.mjs allows that iframe and nothing else. Empty = the popup
// shows its "calendar didn't load" fallback with the phone number.
const BOOKING_HOST = "https://api.leadconnectorhq.com/widget/booking/";
const bookingUrl = process.env.BOOKING_CALENDAR_URL?.trim() ?? "";
export const BOOKING_CALENDAR_URL = bookingUrl.startsWith(BOOKING_HOST) ? bookingUrl : "";
