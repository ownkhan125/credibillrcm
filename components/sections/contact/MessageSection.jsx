import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Card from "@/components/ui/Card";
import ContactForm from "@/components/sections/contact/message/ContactForm";

export default function MessageSection() {
  return (
    <Panel id="message">
      <Container size="narrow">
        <Card className="flex flex-col gap-6 sm:p-10" data-build="card">
          <h2 className="heading-3">Send us a message</h2>
          <ContactForm />
        </Card>
      </Container>
    </Panel>
  );
}
