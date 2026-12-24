"use client";
import { useEffect, useState } from "react";
import Icon from "@/components/ui/Icon";
import { onToast } from "@/lib/toast";

/*
  Short messages in the corner after a form is sent (styles/toast.css).
  Placed once in app/layout.js; show one with toast.success() or
  toast.error() from lib/toast.js. Each one closes by itself.

  Usage: <Toaster />
*/
const TOAST_MS = 5000;

export default function Toaster() {
  const [items, setItems] = useState([]);

  useEffect(
    () =>
      onToast((item) => {
        setItems((current) => [...current, item]);
        setTimeout(() => setItems((current) => current.filter((other) => other.id !== item.id)), TOAST_MS);
      }),
    [],
  );

  return (
    <div className="toaster" aria-live="polite">
      {items.map((item) => (
        <div key={item.id} className="toast neu-raised" role={item.type === "error" ? "alert" : "status"}>
          <span className={item.type === "error" ? "toast-icon toast-icon-error" : "toast-icon"}>
            <Icon name={item.type === "error" ? "close" : "check"} size={16} />
          </span>
          <p>{item.message}</p>
        </div>
      ))}
    </div>
  );
}
