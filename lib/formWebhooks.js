/*
  lib/formWebhooks.js – where each form is sent, read from .env (server only).
  A form without an address is not sent anywhere; the visitor still sees
  the success message.
*/
export const FORM_WEBHOOKS = {
  audit: process.env.AUDIT_FORM_WEBHOOK,
  contact: process.env.CONTACT_FORM_WEBHOOK,
};
