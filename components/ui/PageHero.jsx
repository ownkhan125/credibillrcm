import Panel from "@/components/ui/Panel";
import Container from "@/components/ui/Container";
import Eyebrow from "@/components/ui/Eyebrow";
import Text from "@/components/ui/Text";
import HeroBackdrop from "@/components/ui/HeroBackdrop";

/*
  First section of every inner page, on the same animated background as the
  home hero (styles/hero.css). The title gets the spotlight sweep once on
  load; the buttons (children) slide in.
  `eyebrow` and `text` are optional; `aside` shows more content (a card,
  stats) under the buttons.

  Usage:
    <PageHero
      eyebrow="Day 0 start"
      title={<>A clear path <span className="heading-accent">to better collections.</span></>}
      text="Intro sentence."
      aside={<Card data-build="card">...</Card>}
    >
      <Button href="/audit" variant="accent" data-build="fill">Start</Button>
    </PageHero>
*/
export default function PageHero({ eyebrow, title, text, aside, children }) {
  return (
    <Panel entrance="none" priority trim={false} className="hero-panel page-hero">
      <Container>
        <div className="page-hero-content">
          {eyebrow && <Eyebrow className="mb-5" data-build="fill">{eyebrow}</Eyebrow>}
          <h1 className="heading-1" data-build="spotlight">{title}</h1>
          {text && <Text size="lg" className="mt-6" data-build="text">{text}</Text>}
          {children && <div className="mt-9 flex flex-wrap gap-4">{children}</div>}
          {aside && <div className="mt-10">{aside}</div>}
        </div>
      </Container>
      <HeroBackdrop />
    </Panel>
  );
}
