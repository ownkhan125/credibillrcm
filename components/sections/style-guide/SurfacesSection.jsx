import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

export default function SurfacesSection() {
  return (
    <Panel id="surfaces">
      <Container>
        <SectionHeader
          eyebrow="Surfaces"
          title="Raised and inset"
          text="Raised blocks pop out of the page; inset blocks are pressed in."
        />
        <div className="mt-12 grid gap-8 lg:grid-cols-3">
          <Card>
            <div className="icon-well neu-inset-sm">
              <Icon name="check" />
            </div>
            <h3 className="heading-5 mt-5">Raised card</h3>
            <Text size="sm" className="mt-2">The default card for content blocks.</Text>
          </Card>
          <Card interactive>
            <div className="icon-well neu-inset-sm">
              <Icon name="check" />
            </div>
            <h3 className="heading-5 mt-5">Interactive card</h3>
            <Text size="sm" className="mt-2">Lifts on hover; use it for cards that link somewhere.</Text>
          </Card>
          <Card variant="inset">
            <div className="icon-well neu-raised-sm">
              <Icon name="check" />
            </div>
            <h3 className="heading-5 mt-5">Inset card</h3>
            <Text size="sm" className="mt-2">For wells, stats and grouped details.</Text>
          </Card>
        </div>
      </Container>
    </Panel>
  );
}
