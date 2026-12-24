/*
  lib/toast.js – shows a short message in the corner (rendered by
  components/layout/Toaster.jsx).
  Usage: toast.success("Thanks! ..."); toast.error("Something went wrong ...");
*/
const listeners = new Set();
let nextId = 0;

function show(type, message) {
  const item = { id: ++nextId, type, message };
  listeners.forEach((listener) => listener(item));
}

export const toast = {
  success: (message) => show("success", message),
  error: (message) => show("error", message),
};

// Used by the Toaster. Returns a function that stops listening.
export function onToast(listener) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}
