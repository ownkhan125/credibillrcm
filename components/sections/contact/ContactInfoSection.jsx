import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import ContactCard from "@/components/sections/contact/info/ContactCard";

export default function ContactInfoSection() {
  return (
    <Panel id="contact-info">
      <Container className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        <ContactCard icon="phone" label="Direct Phone" note="Mon-Fri, 8:00 AM - 6:00 PM CST">
          <a href="tel:+14694981232" className="text-link">(469) 498-1232</a>
        </ContactCard>
        <ContactCard icon="mail" label="Email Support" note="1-hour response during business hours">
          <a href="mailto:info@credibillrcm.com" className="text-link">info@credibillrcm.com</a>
        </ContactCard>
        <ContactCard className="md:col-span-2 lg:col-span-1" icon="map-pin" label="Texas Headquarters" note="Serving independent practices in all 50 states">
          3900 S Stonebridge Dr, McKinney, TX 75070, USA
        </ContactCard>
      </Container>
    </Panel>
  );
}
