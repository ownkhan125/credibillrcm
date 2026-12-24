import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import FeatureCard from "@/components/ui/FeatureCard";
import AuditForm from "@/components/sections/audit/form/AuditForm";

export default function AuditFormSection() {
  return (
    <Panel id="request">
      <Container className="grid gap-12 xl:grid-cols-12 xl:gap-16">
        <div className="flex flex-col gap-8 xl:col-span-5">
          <SectionHeader
            eyebrow="Accept the gift"
            title={<>Tell us <span className="heading-accent">where to look.</span></>}
            text="Share a few details and our team will review your billing the same way Dr. Huzzaifa reviewed his family’s — claim by claim, with care."
          />
          <div className="grid gap-5 md:grid-cols-3 xl:grid-cols-1">
            <FeatureCard size="sm" icon="tag" title="No cost" text="The audit is completely free. There is no invoice, now or later." />
            <FeatureCard size="sm" icon="route" title="No obligation" text="You are free to keep the findings and walk away. No pressure to switch." />
            <FeatureCard size="sm" icon="shield-check" title="Protected under HIPAA safeguards" text="We execute a signed BAA before reviewing any practice data." />
          </div>
          <Card variant="inset" as="figure" className="flex flex-col gap-4 sm:p-8" data-build="card">
            <figcaption className="eyebrow">A note from Dr. Huzzaifa</figcaption>
            <blockquote className="heading-accent text-xl leading-relaxed" data-build="text">
              “No doctor should have to practice medicine and fight for payment at the same time. This audit is my way of
              making sure you don’t have to fight blind.”
            </blockquote>
          </Card>
        </div>
        {/* The closing button links here (#audit-form): straight to the form. */}
        <Card id="audit-form" className="flex scroll-mt-32 flex-col gap-6 sm:p-10 xl:col-span-7 xl:self-start" data-build="card">
          <div>
            <h3 className="heading-3">Request your free audit</h3>
            <Text size="sm" className="mt-2">All fields marked with * are required.</Text>
          </div>
          <AuditForm />
        </Card>
      </Container>
    </Panel>
  );
}
