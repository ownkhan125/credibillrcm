import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import FeatureCard from "@/components/ui/FeatureCard";

export default function StandardSection() {
  return (
    <Panel id="standard">
      <Container>
        <SectionHeader
          eyebrow="The CrediBill Standard"
          title={<>Why <span className="whitespace-nowrap">Specialty-Specific</span> <span className="heading-accent">Billing Matters</span></>}
          text="A biller who treats every specialty the same misses the nuance that decides whether your claims get paid or rejected."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-3">
          <FeatureCard
            icon="code"
            title="Correct Codes & Modifiers"
            text="Each specialty relies on specific modifier rules (e.g. 25, 59, XE, KX, GA). We scrub documentation against exact payer edits."
          />
          <FeatureCard
            icon="shield-check"
            title="Clinical Denial Defense"
            text="Psychiatry fights parity denials; dermatology fights bundling. Our certified team appeals with clinical notes and medical necessity."
          />
          <FeatureCard
            icon="id-card"
            title="Seamless Credentialing"
            text="Taxonomy registration, panel contracting, and Medicare revalidation managed without gaps in your provider billing."
          />
        </div>
      </Container>
    </Panel>
  );
}
