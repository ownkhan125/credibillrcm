import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import ColorSwatch from "@/components/sections/style-guide/ColorSwatch";

export default function ColorsSection() {
  return (
    <Panel id="colors">
      <Container>
        <SectionHeader
          eyebrow="Style guide"
          title={<>Neumorphic theme, <span className="heading-accent">CrediBill colors.</span></>}
          text="Every role below comes from styles/theme.css. Page and cards share one surface color; depth comes only from shadows."
        />
        <div className="mt-12 grid grid-cols-2 gap-6 sm:grid-cols-4 lg:grid-cols-6">
          <ColorSwatch name="surface" className="bg-surface" />
          <ColorSwatch name="surface-muted" className="bg-surface-muted" />
          <ColorSwatch name="primary" className="bg-primary" />
          <ColorSwatch name="primary-hover" className="bg-primary-hover" />
          <ColorSwatch name="accent" className="bg-accent" />
          <ColorSwatch name="accent-text" className="bg-accent-text" />
          <ColorSwatch name="heading" className="bg-heading" />
          <ColorSwatch name="muted" className="bg-muted" />
          <ColorSwatch name="border" className="bg-border" />
          <ColorSwatch name="inverse" className="bg-inverse" />
          <ColorSwatch name="ring" className="bg-ring" />
          <ColorSwatch name="danger" className="bg-danger" />
        </div>
      </Container>
    </Panel>
  );
}
