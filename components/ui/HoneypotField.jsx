import { HONEYPOT_FIELD } from "@/lib/formFields";

/*
  Hidden field that only bots fill in (styles/forms.css). The form route
  gives a filled one a fake success and sends nothing. Put one in every form.

  Usage: <HoneypotField />
*/
export default function HoneypotField() {
  return (
    <div className="honeypot" aria-hidden="true">
      <label htmlFor={HONEYPOT_FIELD}>Leave this field empty</label>
      <input id={HONEYPOT_FIELD} name={HONEYPOT_FIELD} type="text" tabIndex={-1} autoComplete="off" />
    </div>
  );
}
