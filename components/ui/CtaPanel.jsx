import Panel from "@/components/ui/Panel";
import Container from "@/components/ui/Container";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";

/*
  Call-to-action section: a centered card with a title, a text, buttons
  (children) and an optional small note under them.
  Tones: "light" (default), "inverse" (dark; use accent / inverse buttons).

  Usage:
    <CtaPanel id="get-started" title="Ready?" text="Short sentence." note="No obligation">
      <Button href="/audit" variant="accent" data-build="fill">Claim Your Free Audit</Button>
    </CtaPanel>
*/
export default function CtaPanel({ id, tone = "light", title, text, note, children }) {
  return (
    <Panel id={id} tone={tone}>
      <Container>
        <Card className="flex flex-col items-center px-6 py-14 text-center sm:px-12 lg:py-20" data-build="card">
          <h2 className="heading-2 max-w-4xl" data-build="spotlight">{title}</h2>
          <Text size="lg" className="mt-6 max-w-2xl" data-build="text">{text}</Text>
          <div className="mt-10 flex flex-wrap justify-center gap-4">{children}</div>
          {note && <p className="eyebrow mt-8" data-build="fill">{note}</p>}
        </Card>
      </Container>
    </Panel>
  );
}
