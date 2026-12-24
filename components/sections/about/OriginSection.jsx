import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Eyebrow from "@/components/ui/Eyebrow";

export default function OriginSection() {
  return (
    <Panel id="origin">
      <Container className="grid gap-8 lg:grid-cols-12">
        <Card className="flex flex-col gap-4 sm:p-10 lg:col-span-5 lg:self-start" data-build="card">
          <Eyebrow className="self-start" data-build="fill">It started with his mother</Eyebrow>
          <h2 className="heading-2" data-build="spotlight">
            The care was there. <span className="heading-accent">The payment wasn’t.</span>
          </h2>
        </Card>
        <Card variant="inset" className="flex flex-col gap-6 sm:p-10 lg:col-span-7" data-build="card">
          <Text size="lg" data-build="text">
            Dr. Huzzaifa Mohammad grew up around medicine. His mother, a practicing psychiatrist, devoted her career to
            patients who trusted her with some of the hardest moments of their lives.
          </Text>
          <Text size="lg" data-build="text">
            But behind the care was a problem her patients never saw. Claims came back denied. Follow-up fell behind.
            Payments that should have arrived in weeks took months, and some answers never came at all.
          </Text>
          <p className="heading-accent text-2xl leading-snug sm:text-3xl" data-build="text">
            She had done the work. The system still made her chase the payment.
          </p>
        </Card>
      </Container>
    </Panel>
  );
}
