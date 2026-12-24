import ContactHeroSection from "@/components/sections/contact/ContactHeroSection";
import ContactInfoSection from "@/components/sections/contact/ContactInfoSection";
import MessageSection from "@/components/sections/contact/MessageSection";
import ContactCtaSection from "@/components/sections/contact/ContactCtaSection";

export const metadata = {
  title: "Contact CrediBill RCM – 1-Hour Response SLA",
  description:
    "Connect directly with CrediBill RCM. Call (469) 498-1232, email info@credibillrcm.com, or submit our message form for a guaranteed 1-hour response.",
  openGraph: {
    title: "Contact CrediBill RCM – 1-Hour Response SLA",
    description: "Direct access to CrediBill RCM’s leadership and medical billing team.",
  },
};

export default function ContactPage() {
  return (
    <>
      <ContactHeroSection />
      <ContactInfoSection />
      <MessageSection />
      <ContactCtaSection />
    </>
  );
}
