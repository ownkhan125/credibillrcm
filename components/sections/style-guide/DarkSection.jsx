import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Button from "@/components/ui/Button";
import FormField from "@/components/ui/FormField";
import Icon from "@/components/ui/Icon";

export default function DarkSection() {
  return (
    <Panel id="dark" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="Dark sections"
          title={<>Same classes, <span className="heading-accent">dark surface.</span></>}
          text="The inverse tone remaps colors and shadows, so cards, buttons and fields need no extra props."
        />
        <div className="mt-12 grid gap-8 md:grid-cols-2">
          <Card>
            <div className="icon-well neu-inset-sm">
              <Icon name="check" />
            </div>
            <h3 className="heading-5 mt-5">Raised card on dark</h3>
            <Text size="sm" className="mt-2">Shadows switch to a deep shadow and a soft green highlight.</Text>
            <div className="mt-6 flex flex-wrap gap-4">
              <Button variant="accent">Accent</Button>
              <Button variant="inverse">Inverse</Button>
            </div>
          </Card>
          <Card variant="inset">
            <FormField label="Email" name="sg-dark-email" type="email" placeholder="jane@clinic.com" />
          </Card>
        </div>
      </Container>
    </Panel>
  );
}
