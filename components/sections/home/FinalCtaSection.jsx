import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import Text from "@/components/ui/Text";

export default function FinalCtaSection() {
  return (
    <Panel id="get-started">
      <Container>
        <Card className="flex flex-col items-center px-6 py-14 text-center sm:px-12 lg:py-20" data-build="card">
          <h2 className="heading-2 max-w-4xl" data-build="spotlight">
            You take care of your patients. <span className="heading-accent">Let us take care of the claims.</span>
          </h2>
          <Text size="lg" className="mt-6 max-w-2xl" data-build="text">
            Talk with a team founded on one simple belief: doctors should get paid for the care they provide.
          </Text>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href="/audit" variant="accent" data-build="fill">Let’s Grow Your Practice</Button>
            <Button href="tel:+14694981232" variant="outline" data-build="fill">Call (469) 498-1232</Button>
          </div>
        </Card>
      </Container>
    </Panel>
  );
}
