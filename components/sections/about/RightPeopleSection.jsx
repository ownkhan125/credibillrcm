import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";

export default function RightPeopleSection() {
  return (
    <Panel id="right-people" tone="inverse">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <SectionHeader
          className="lg:col-span-5"
          eyebrow="Finding the right people"
          title={<>A team that had answers, <span className="heading-accent">not excuses.</span></>}
        />
        <Card className="flex flex-col gap-6 sm:p-10 lg:col-span-7" data-build="card">
          <Text size="lg" data-build="text">
            His search finally led him to a group of revenue cycle professionals who were different from everyone he had
            worked with before.
          </Text>
          <Text size="lg" data-build="text">
            Together they brought decades of experience in medical billing, coding, denial management, A/R recovery and
            practice operations. They knew how payers think, how appeals are won and why claims fail long before they’re
            submitted.
          </Text>
          <Text size="lg" data-build="text">
            Most importantly, they didn’t make excuses. When he asked why a claim was denied, they had an answer. When
            he asked what happened next, they had a plan.
          </Text>
          <p className="heading-accent text-xl leading-snug sm:text-2xl" data-build="text">
            For the first time, Dr. Huzzaifa had found the billing partner he had been looking for. So he asked them a
            bigger question: what if we built this for every doctor?
          </p>
        </Card>
      </Container>
    </Panel>
  );
}
