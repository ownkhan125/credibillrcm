import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Text from "@/components/ui/Text";
import Card from "@/components/ui/Card";

export default function TypographySection() {
  return (
    <Panel id="typography">
      <Container>
        <Card className="flex flex-col gap-6 sm:p-10">
          <p className="eyebrow">Eyebrow label</p>
          <h1 className="heading-1">
            Medical billing <span className="heading-accent">built by a doctor.</span>
          </h1>
          <h2 className="heading-2">Heading 2: section title</h2>
          <h3 className="heading-3">Heading 3: title inside text pages</h3>
          <h4 className="heading-4">Heading 4: small block title</h4>
          <h5 className="heading-5">Heading 5: card or question title</h5>
          <Text size="lg">Lead text: the intro paragraph under a section title.</Text>
          <Text>Body text: normal paragraphs use the muted role for a softer read on the surface.</Text>
          <Text size="sm">Small text: captions, notes and labels.</Text>
        </Card>
      </Container>
    </Panel>
  );
}
