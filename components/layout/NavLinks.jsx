import NavLink from "@/components/layout/NavLink";

/*
  The site's page links, written once for the desktop nav and the mobile menu.

  Usage: <NavLinks variant="mobile" onNavigate={close} />
*/
export default function NavLinks({ variant = "desktop", onNavigate }) {
  return (
    <>
      <NavLink href="/" variant={variant} onClick={onNavigate}>Home</NavLink>
      <NavLink href="/services" variant={variant} onClick={onNavigate}>Services</NavLink>
      <NavLink href="/specialties" variant={variant} onClick={onNavigate}>Specialties</NavLink>
      <NavLink href="/how-we-work" variant={variant} onClick={onNavigate}>How We Work</NavLink>
      <NavLink href="/weekly-reporting" variant={variant} onClick={onNavigate}>Weekly Reporting</NavLink>
      <NavLink href="/about" variant={variant} onClick={onNavigate}>About Us</NavLink>
      <NavLink href="/faq" variant={variant} onClick={onNavigate}>FAQ</NavLink>
      <NavLink href="/contact" variant={variant} onClick={onNavigate}>Contact</NavLink>
    </>
  );
}
