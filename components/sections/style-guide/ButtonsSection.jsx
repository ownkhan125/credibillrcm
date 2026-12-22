import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";

export default function ButtonsSection() {
  return (
    <Panel id="buttons">
      <Container>
        <SectionHeader
          eyebrow="Buttons"
          title="Filled, soft and pressed"
          text="Hover lifts a button; clicking presses it into the surface. Tab to see the focus ring."
        />
        <div className="mt-12 flex flex-wrap items-center gap-6">
          <Button>Primary</Button>
          <Button variant="accent">Accent</Button>
          <Button variant="outline">Outline</Button>
          <Button size="sm">Small primary</Button>
          <Button variant="accent" size="sm">Small accent</Button>
          <Button disabled>Disabled</Button>
        </div>
      </Container>
    </Panel>
  );
}
