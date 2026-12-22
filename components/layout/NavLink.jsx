"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";

/*
  One header navigation link; marks itself active on its own page.
  Variants: "desktop" (pill in the header bar), "mobile" (row in the mobile menu).

  Usage: <NavLink href="/services" variant="mobile" onClick={close}>Services</NavLink>
*/
const variantClasses = {
  desktop: ["nav-link", "nav-link-active"],
  mobile: ["mobile-nav-link", "mobile-nav-link-active"],
};

export default function NavLink({ href, variant = "desktop", onClick, children }) {
  const pathname = usePathname();
  const active = pathname === href;
  const [base, activeClass] = variantClasses[variant];

  return (
    <Link href={href} onClick={onClick} aria-current={active ? "page" : undefined} className={cn(base, active && activeClass)}>
      {children}
    </Link>
  );
}
