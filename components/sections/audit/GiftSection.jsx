import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";

export default function GiftSection() {
  return (
    <Panel id="gift" tone="inverse">
      <Container>
        <SectionHeader
          eyebrow="What the gift includes"
          title={<>Four things you’ll walk away with — <span className="heading-accent">yours to keep.</span></>}
        />
        <ol className="mt-14 grid gap-8 md:grid-cols-2 xl:grid-cols-4">
          <Card as="li" className="flex flex-col gap-8 sm:p-8" data-build="card">
            <span className="service-number" data-build="pop">01</span>
            <p className="heading-4">Unworked denials and why they happened</p>
          </Card>
          <Card as="li" className="flex flex-col gap-8 sm:p-8" data-build="card">
            <span className="service-number" data-build="pop">02</span>
            <p className="heading-4">Aging claims that can still be recovered</p>
          </Card>
          <Card as="li" className="flex flex-col gap-8 sm:p-8" data-build="card">
            <span className="service-number" data-build="pop">03</span>
            <p className="heading-4">Coding and payer patterns costing you money</p>
          </Card>
          <Card as="li" className="flex flex-col gap-8 sm:p-8" data-build="card">
            <span className="service-number" data-build="pop">04</span>
            <p className="heading-4">A plain-English summary you can keep, whether you work with us or not</p>
          </Card>
        </ol>
        <Text size="lg" className="mx-auto mt-12 max-w-3xl text-center" data-build="text">
          Whether you decide to work with us or not, the findings are yours. No cost, no obligation, no pressure — just
          clarity.
        </Text>
      </Container>
    </Panel>
  );
}
