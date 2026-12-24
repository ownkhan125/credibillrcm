import Link from "next/link";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Icon from "@/components/ui/Icon";
import Text from "@/components/ui/Text";
import SectionEntrance from "@/components/animations/SectionEntrance";
import BuildOnScroll from "@/components/animations/BuildOnScroll";
import FooterLink from "@/components/layout/FooterLink";

/*
  Site footer: dark neumorphic panel, painted in from left to right on scroll.
  The wall above ends in a raised ledge across its top (styles/wall.css).
*/
export default function Footer() {
  return (
    <SectionEntrance as="footer" type="paint" className="site-footer panel-inverse">
      <span className="footer-ledge" aria-hidden="true">
        <span className="ledge-light-track">
          <span className="ledge-light" />
        </span>
      </span>
      <BuildOnScroll>
        <Container>
          <Card variant="inset" className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between" data-build="card">
            <div>
              <p className="footer-heading" data-build="fill">CrediBill RCM Practice Guarantee:</p>
              <p className="heading-5 mt-2" data-build="spotlight">1-Hour Response SLA · Signed BAA Prior to Data Access · Zero Contract <span className="whitespace-nowrap">Lock-in</span></p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Pill variant="raised" data-build="fill">All 50 States</Pill>
              <Pill variant="raised" data-build="fill">18+ Medical Specialties</Pill>
              <Pill variant="raised" data-build="fill">Weekly Claim Audit Reports</Pill>
            </div>
          </Card>

          <div className="mt-16 grid gap-12 md:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
            <div>
              <p className="footer-wordmark" data-build="fill">
                Credi<span className="footer-wordmark-accent">Bill</span> <span className="eyebrow">RCM</span>
              </p>
              <Text size="sm" className="mt-5 max-w-sm" data-build="text">
                CrediBill RCM follows up and recovers for independent practices in every specialty. Every week you get a
                report that explains each denied claim, what we did about it, and where it stands now.
              </Text>
              <div className="mt-6 flex flex-wrap gap-3">
                <Pill check data-build="fill">HIPAA-Compliant</Pill>
                <Pill check data-build="fill">1-Hour Response</Pill>
                <Pill check data-build="fill">All 50 States</Pill>
              </div>
            </div>

            <nav aria-label="Services" data-build="fill">
              <p className="footer-heading">Services</p>
              <ul className="mt-5 flex flex-col gap-3">
                <FooterLink href="/services">All 8 Services →</FooterLink>
                <FooterLink href="/services">Billing Analytics</FooterLink>
                <FooterLink href="/services">Revenue Cycle Management</FooterLink>
                <FooterLink href="/services">Credentialing &amp; Enrollment</FooterLink>
                <FooterLink href="/services">Medical Billing Management</FooterLink>
                <FooterLink href="/services">Medical Coding Services</FooterLink>
                <FooterLink href="/services">A/R Recovery &amp; Denial Management</FooterLink>
                <FooterLink href="/services">Eligibility &amp; Prior Authorization</FooterLink>
                <FooterLink href="/services">Virtual Front Office Assistance</FooterLink>
              </ul>
            </nav>

            <nav aria-label="Company" data-build="fill">
              <p className="footer-heading">Company</p>
              <ul className="mt-5 flex flex-col gap-3">
                <FooterLink href="/">Home</FooterLink>
                <FooterLink href="/about">About Us (Dr. Huzzaifa)</FooterLink>
                <FooterLink href="/specialties">Specialties</FooterLink>
                <FooterLink href="/how-we-work">How We Work</FooterLink>
                <FooterLink href="/weekly-reporting">Weekly Reporting</FooterLink>
                <FooterLink href="/faq">FAQ</FooterLink>
                <FooterLink href="/audit">Complimentary Billing Audit</FooterLink>
                <FooterLink href="/contact">Contact Us</FooterLink>
              </ul>
              <p className="heading-5 mt-8">Think your billing is fine?</p>
              <Link href="/audit" className="footer-link mt-2 inline-flex items-center gap-2">
                See What Your Payers Owe You
                <Icon name="arrow-right" size={16} motion="nudge" />
              </Link>
            </nav>

            <div data-build="fill">
              <p className="footer-heading">Contact</p>
              <p className="heading-5 mt-5">Credibill RCM LLC</p>
              <ul className="mt-4 flex flex-col gap-4">
                <li className="footer-link flex gap-3">
                  <Icon name="map-pin" size={18} className="mt-0.5" />
                  3900 S Stonebridge Dr, McKinney, TX 75070, USA
                </li>
                <li>
                  <a href="tel:+14694981232" className="footer-link flex gap-3">
                    <Icon name="phone" size={18} motion="ring" className="mt-0.5" />
                    (469) 498-1232
                  </a>
                </li>
                <li>
                  <a href="mailto:info@credibillrcm.com" className="footer-link flex gap-3">
                    <Icon name="mail" size={18} motion="draw" className="mt-0.5" />
                    info@credibillrcm.com
                  </a>
                </li>
                <li className="footer-link flex gap-3">
                  <Icon name="clock" size={18} className="mt-0.5" />
                  Hours: Mon–Fri, 8:00 AM – 6:00 PM CST
                </li>
              </ul>
            </div>
          </div>

          <div className="footer-bottom mt-16 flex flex-col gap-4 pt-8 md:flex-row md:items-center md:justify-between">
            <p className="small-text">© 2026 Credibill RCM LLC. Medical billing, A/R recovery and revenue analytics.</p>
            <div className="flex flex-wrap gap-6">
              <Link href="/contact" className="footer-link">Privacy &amp; HIPAA</Link>
              <Link href="/contact" className="footer-link">Contact</Link>
              <Link href="/audit" className="footer-link">Request Audit</Link>
            </div>
          </div>
        </Container>
      </BuildOnScroll>
    </SectionEntrance>
  );
}
