"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import HoneypotField from "@/components/ui/HoneypotField";
import { sendForm } from "@/lib/sendForm";
import { toast } from "@/lib/toast";

/*
  "Send us a message" form on the Contact page. Sends through the
  "contact" form route; its fields must match the contact form in
  lib/formFields.js. After sending it shows a toast and empties itself.

  Usage: <ContactForm />
*/
export default function ContactForm() {
  const [sending, setSending] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setSending(true);
    const ok = await sendForm("contact", Object.fromEntries(new FormData(form)));
    setSending(false);
    if (!ok) {
      toast.error("Something went wrong on our end. Please try again or call us.");
      return;
    }
    toast.success("Thanks! We’ll get back to you within 1 hour during business hours.");
    form.reset();
  }

  return (
    <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit}>
      <HoneypotField />
      <FormField label="Name" name="name" autoComplete="name" maxLength={200} required />
      <FormField label="Email" name="email" type="email" autoComplete="email" maxLength={200} required />
      <FormField label="Phone" name="phone" type="tel" pattern="[0-9\+\(\)\.\- ]{7,40}" autoComplete="tel" />
      <FormField label="Practice name" name="practice" autoComplete="organization" maxLength={200} />
      <FormField label="Message" name="message" as="textarea" maxLength={3000} className="sm:col-span-2" />
      <Button type="submit" className="w-full sm:col-span-2" disabled={sending}>Send message</Button>
    </form>
  );
}
