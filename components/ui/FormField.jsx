import { cn } from "@/lib/cn";

/*
  Label + pressed-in input (or textarea), from styles/forms.css.
  - `as="textarea"` renders a textarea.
  - `error` shows a message and marks the field invalid.
  Other props (type, required, placeholder...) go to the input.

  Usage:
    <FormField label="Email" name="email" type="email" required />
    <FormField label="Message" name="message" as="textarea" hint="Max 3000 characters." />
*/
export default function FormField({ label, name, as = "input", hint, error, className, ...props }) {
  const Field = as;
  const messageId = `${name}-message`;
  const message = error || hint;

  return (
    <div className={cn("form-field", className)}>
      <label htmlFor={name} className="form-label">{label}</label>
      <Field
        id={name}
        name={name}
        className={cn("form-input neu-inset-sm", as === "textarea" && "form-textarea")}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={message ? messageId : undefined}
        {...props}
      />
      {message && (
        <p id={messageId} className={error ? "form-error" : "form-hint"}>{message}</p>
      )}
    </div>
  );
}
