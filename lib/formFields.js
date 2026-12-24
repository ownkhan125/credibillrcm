/*
  lib/formFields.js – the only fields each form may send, their type and
  maximum length. The form route drops every other field.
  Types: "text" (default), "email", "tel", "number" (a plain amount),
  "choice" (one of `options`). A new field in a form is also added here.
*/
export const HONEYPOT_FIELD = "company_website";

export const FORM_FIELDS = {
  audit: {
    name: { required: true, max: 200 },
    practice: { required: true, max: 200 },
    email: { required: true, type: "email", max: 200 },
    phone: { required: true, type: "tel", max: 40 },
    specialty: {
      type: "choice",
      options: [
        "Mental & Behavioral Health",
        "Nephrology",
        "Cardiology",
        "Internal Medicine & Primary Care",
        "Pediatrics",
        "Orthopedics",
        "Physical Therapy",
        "Chiropractic",
        "Urgent Care",
        "Gastroenterology",
        "Pain Management",
        "OB/GYN",
        "Dermatology",
        "Neurology",
        "Pulmonology",
        "Oncology",
        "Urology",
        "Podiatry",
        "Other / Multi-specialty",
      ],
    },
    software: {
      type: "choice",
      options: [
        "Tebra (Kareo)",
        "AdvancedMD",
        "athenahealth",
        "eClinicalWorks",
        "NextGen",
        "Practice Fusion",
        "SimplePractice",
        "DrChrono",
        "CareCloud",
        "ModMed",
        "Epic",
        "Office Ally",
        "CollaborateMD",
        "TherapyNotes",
        "WebPT",
        "Other / Not sure",
      ],
    },
    collections: { type: "number", max: 15 },
  },
  contact: {
    name: { required: true, max: 200 },
    email: { required: true, type: "email", max: 200 },
    phone: { type: "tel", max: 40 },
    practice: { max: 200 },
    message: { max: 3000 },
  },
};

const PATTERNS = {
  email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
  tel: /^[0-9+().\-\s]{7,40}$/,
  number: /^\d+(\.\d{1,2})?$/,
};

/*
  Checks a sent body against a form's fields. Returns the clean data (only
  known fields, trimmed strings) or null when a field is missing or wrong.
*/
export function cleanFormData(fields, body) {
  const data = {};
  for (const [name, rule] of Object.entries(fields)) {
    const raw = body[name];
    const value = typeof raw === "string" ? raw.trim() : "";
    if (raw !== undefined && typeof raw !== "string") return null;
    if (!value) {
      if (rule.required) return null;
      continue;
    }
    const type = rule.type ?? "text";
    if (rule.max && value.length > rule.max) return null;
    if (type === "choice" && !rule.options.includes(value)) return null;
    if (PATTERNS[type] && !PATTERNS[type].test(value)) return null;
    data[name] = value;
  }
  return data;
}
