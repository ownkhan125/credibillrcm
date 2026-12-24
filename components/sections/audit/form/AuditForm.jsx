"use client";
import { useState } from "react";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";
import FormField from "@/components/ui/FormField";
import FormSuccess from "@/components/ui/FormSuccess";
import HoneypotField from "@/components/ui/HoneypotField";
import { sendForm } from "@/lib/sendForm";
import { toast } from "@/lib/toast";
import { queueRefresh } from "@/lib/gsap";

/*
  Free audit request form. Sends through the "audit" form route; its
  fields and dropdown choices must match the audit form in lib/formFields.js. After sending it
  shows a toast and a "Request received!" card in place of the form.

  Usage: <AuditForm />
*/
const REQUIRED = ["name", "practice", "email", "phone"];

export default function AuditForm() {
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(null);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (REQUIRED.some((name) => !data[name].trim())) {
      toast.error("Please fill in your name, practice name, email and phone number.");
      return;
    }
    // A mistyped email or phone gets the browser's own message.
    if (!form.reportValidity()) return;
    setSending(true);
    const ok = await sendForm("audit", data);
    setSending(false);
    if (!ok) {
      toast.error("Something went wrong on our end. Please try again or call us.");
      return;
    }
    toast.success("Audit request submitted! We’ll reply within 1 business hour.");
    setSent(data);
    queueRefresh();
  }

  function again() {
    setSent(null);
    queueRefresh();
  }

  if (sent) {
    return (
      <FormSuccess
        title="Request received!"
        text={`Thanks, ${sent.name}. A billing specialist will reach out within 1 business hour to set up secure access for your audit. We sign a BAA before touching any patient data.`}
      >
        <Button variant="outline" onClick={again}>Submit another request</Button>
      </FormSuccess>
    );
  }

  return (
    <form className="grid gap-5 sm:grid-cols-2" onSubmit={submit} noValidate>
      <HoneypotField />
      <FormField label="Your name" name="name" placeholder="Dr. Jane Smith" autoComplete="name" required />
      <FormField label="Practice name" name="practice" placeholder="Keystone Family Practice" autoComplete="organization" required />
      <FormField label="Work email" name="email" type="email" placeholder="you@practice.com" autoComplete="email" required />
      <FormField
        label="Phone"
        name="phone"
        type="tel"
        placeholder="(469) 498-1232"
        pattern="[0-9\+\(\)\.\- ]{7,40}"
        autoComplete="tel"
        required
      />
      <FormField label="Specialty" name="specialty" as="select" defaultValue="">
        <option value="" />
        <option>Mental &amp; Behavioral Health</option>
        <option>Nephrology</option>
        <option>Cardiology</option>
        <option>Internal Medicine &amp; Primary Care</option>
        <option>Pediatrics</option>
        <option>Orthopedics</option>
        <option>Physical Therapy</option>
        <option>Chiropractic</option>
        <option>Urgent Care</option>
        <option>Gastroenterology</option>
        <option>Pain Management</option>
        <option>OB/GYN</option>
        <option>Dermatology</option>
        <option>Neurology</option>
        <option>Pulmonology</option>
        <option>Oncology</option>
        <option>Urology</option>
        <option>Podiatry</option>
        <option>Other / Multi-specialty</option>
      </FormField>
      <FormField label="Billing software" name="software" as="select" defaultValue="">
        <option value="" />
        <option>Tebra (Kareo)</option>
        <option>AdvancedMD</option>
        <option>athenahealth</option>
        <option>eClinicalWorks</option>
        <option>NextGen</option>
        <option>Practice Fusion</option>
        <option>SimplePractice</option>
        <option>DrChrono</option>
        <option>CareCloud</option>
        <option>ModMed</option>
        <option>Epic</option>
        <option>Office Ally</option>
        <option>CollaborateMD</option>
        <option>TherapyNotes</option>
        <option>WebPT</option>
        <option>Other / Not sure</option>
      </FormField>
      <FormField
        label="Monthly net collections ($)"
        name="collections"
        type="number"
        min="0"
        step="0.01"
        placeholder="e.g. 75000"
        className="sm:col-span-2"
        hint="Optional — helps us benchmark your current collections against your specialty average."
      />
      <div className="flex flex-col items-start gap-4 sm:col-span-2">
        <Button type="submit" variant="accent" disabled={sending}>Find My Missing Revenue</Button>
        <Text size="sm">100% HIPAA confidential. BAA signed before any data access. No obligation.</Text>
      </div>
    </form>
  );
}
