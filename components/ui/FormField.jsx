import { cn } from "@/lib/cn";
import Icon from "@/components/ui/Icon";

/*
  Label + pressed-in input, textarea or select, from styles/forms.css.
  - `as="textarea"` renders a textarea, `as="select"` a select (options as children).
  - `error` shows a message and marks the field invalid; `hint` a small note.
  - `required` adds a * after the label.
  Other props (type, required, placeholder...) go to the input.

  Usage:
    <FormField label="Email" name="email" type="email" required />
    <FormField label="Message" name="message" as="textarea" hint="Max 3000 characters." />
    <FormField label="Specialty" name="specialty" as="select"><option value="" /><option>Cardiology</option></FormField>
*/
export default function FormField({ label, name, as = "input", hint, error, required, className, children, ...props }) {
  const Field = as;
  const messageId = `${name}-message`;
  const message = error || hint;
  const field = (
    <Field
      id={name}
      name={name}
      className={cn("form-input neu-inset-sm", as === "textarea" && "form-textarea", as === "select" && "form-select")}
      aria-invalid={error ? "true" : undefined}
      aria-describedby={message ? messageId : undefined}
      required={required}
      {...props}
    >
      {children}
    </Field>
  );

  return (
    <div className={cn("form-field", className)}>
      <label htmlFor={name} className="form-label">
        {label}
        {required && <span aria-hidden="true"> *</span>}
      </label>
      {as === "select" ? (
        <div className="form-select-wrap">
          {field}
          <span className="form-select-icon">
            <Icon name="chevron-down" size={18} />
          </span>
        </div>
      ) : (
        field
      )}
      {message && (
        <p id={messageId} className={error ? "form-error" : "form-hint"}>{message}</p>
      )}
    </div>
  );
}
