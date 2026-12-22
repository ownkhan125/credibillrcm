"use client";
import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import Container from "@/components/ui/Container";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import NavLinks from "@/components/layout/NavLinks";

/*
  Fixed site header (styles/navigation.css): dark top bar (from lg),
  logo + navigation + audit button, and a mobile menu below xl.
  It stays outside the smooth-scroll wrapper.
*/
const MENU_TRANSITION = { duration: 0.3, ease: [0.4, 0, 0.2, 1] };

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <div className="header-topbar panel-inverse">
        <Container className="header-topbar-inner">
          <p className="flex items-center gap-3">
            <span className="header-topbar-badge">1-HOUR SLA</span>
            <span>1-hour response to every client message during business hours · Independent practices · every specialty · all 50 states</span>
          </p>
          <div className="flex shrink-0 items-center gap-6">
            <a href="tel:+14694981232" className="header-topbar-link">
              <Icon name="phone" size={14} motion="ring" />
              (469) 498-1232
            </a>
            <a href="mailto:info@credibillrcm.com" className="header-topbar-link">
              <Icon name="mail" size={14} motion="draw" />
              info@credibillrcm.com
            </a>
          </div>
        </Container>
      </div>

      <div className="header-bar">
        <Container className="header-bar-inner">
          <Logo priority />
          <nav aria-label="Main" className="desktop-nav">
            <NavLinks />
          </nav>
          <div className="flex items-center gap-3">
            <Button href="/audit" variant="accent" size="sm" className="header-cta">Find My Missing Revenue</Button>
            <button
              type="button"
              className="menu-toggle neu-raised-sm"
              aria-expanded={menuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle navigation"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <Icon name={menuOpen ? "close" : "menu"} size={22} />
            </button>
          </div>
        </Container>
      </div>

      <AnimatePresence initial={false}>
        {menuOpen && (
          <motion.nav
            id="mobile-menu"
            aria-label="Mobile"
            className="mobile-menu"
            initial={{ height: 0 }}
            animate={{ height: "auto" }}
            exit={{ height: 0 }}
            transition={MENU_TRANSITION}
          >
            <Container className="flex flex-col gap-1 py-5">
              <NavLinks variant="mobile" onNavigate={closeMenu} />
              <Button href="/audit" variant="accent" className="mt-4" onClick={closeMenu}>Find My Missing Revenue</Button>
              <p className="small-text mt-4 text-center">HIPAA-Compliant · All 50 States · 1-Hour SLA</p>
            </Container>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
