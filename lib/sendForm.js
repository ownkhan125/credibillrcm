/*
  lib/sendForm.js – sends a form from the browser to the site's own form
  route. Returns true when the route accepted it.
  Usage: const ok = await sendForm("audit", { firstName: "Ann", ... });
*/
export async function sendForm(form, data) {
  try {
    const response = await fetch(`/api/forms/${form}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
    });
    return response.ok;
  } catch {
    return false;
  }
}
