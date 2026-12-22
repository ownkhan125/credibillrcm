import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import FormField from "@/components/ui/FormField";
import Button from "@/components/ui/Button";

export default function FormSection() {
  return (
    <Panel id="forms">
      <Container size="narrow">
        <SectionHeader
          eyebrow="Forms"
          title="Pressed-in fields"
          text="Fields sit inside the surface. Focus shows the ring color; errors show the danger color."
        />
        <Card className="mt-12 grid gap-6 sm:grid-cols-2 sm:p-10">
          <FormField label="Full name" name="sg-name" placeholder="Dr. Jane Smith" />
          <FormField label="Email" name="sg-email" type="email" placeholder="jane@clinic.com" error="Please enter a valid email." />
          <FormField label="Message" name="sg-message" as="textarea" hint="Max 3000 characters." className="sm:col-span-2" />
          <div className="sm:col-span-2">
            <Button>Send message</Button>
          </div>
        </Card>
      </Container>
    </Panel>
  );
}
