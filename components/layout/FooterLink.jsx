import Link from "next/link";

/*
  One link in the footer columns (styles/layout.css).
  Usage: <FooterLink href="/services">Billing Analytics</FooterLink>
*/
export default function FooterLink({ href, children }) {
  return (
    <li>
      <Link href={href} className="footer-link">{children}</Link>
    </li>
  );
}
