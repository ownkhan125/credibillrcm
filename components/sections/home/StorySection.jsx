import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Eyebrow from "@/components/ui/Eyebrow";

export default function StorySection() {
  return (
    <Panel id="story">
      <Container className="grid gap-8 lg:grid-cols-12">
        <Card className="flex flex-col justify-between gap-10 sm:p-10 lg:col-span-5" data-build="card">
          <div>
            <Eyebrow data-build="fill">Why Credibill exists</Eyebrow>
            <h2 className="heading-2 mt-4" data-build="spotlight">
              This started <span className="heading-accent">at home.</span>
            </h2>
          </div>
          <div data-build="fill">
            <Button href="/about">Read the Full Story</Button>
          </div>
        </Card>

        <Card variant="inset" className="flex flex-col gap-6 sm:p-10 lg:col-span-7" data-build="card">
          <Text size="lg" data-build="text">
            Dr. Huzzaifa’s mother is a psychiatrist who spent her career caring for patients. Yet even after the care
            was delivered, claims came back denied, payments stalled and no one could clearly explain why.
          </Text>
          <Text size="lg" data-build="text">
            He saw the same frustration among other doctors in his extended family. Good physicians were doing the work
            and still fighting to be paid for it.
          </Text>
          <p className="heading-accent text-2xl leading-snug sm:text-3xl" data-build="text">
            So he partnered with revenue cycle experts to build the billing company he wanted for his own family.
          </p>
        </Card>
      </Container>
    </Panel>
  );
}
