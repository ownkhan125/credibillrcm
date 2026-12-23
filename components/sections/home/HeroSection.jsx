import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";
import Eyebrow from "@/components/ui/Eyebrow";
import VideoEmbed from "@/components/ui/VideoEmbed";
import PointerParallax from "@/components/animations/PointerParallax";
import StripeGlints from "@/components/animations/StripeGlints";

export default function HeroSection() {
  return (
    <Panel id="hero" entrance="none" priority trim={false} className="hero-panel">
      <Container className="grid items-center gap-12 xl:grid-cols-[1.05fr_1fr] xl:gap-20">
        <div>
          <Eyebrow data-build="fill">Physician-founded medical billing</Eyebrow>
          <h1 className="heading-1 mt-5" data-build="spotlight">
            Medical billing <span className="heading-accent">built by a doctor,</span> for doctors.
          </h1>
          <Text size="lg" className="mt-6 max-w-2xl" data-build="text">
            Credibill RCM was founded by Dr. Huzzaifa Mohammad, a practicing dermatologist who watched denied claims
            wear down his mother’s practice. Today, we work every claim as if it belonged to our own family.
          </Text>
          <div className="mt-9 flex flex-wrap gap-4">
            <Button href="/audit" variant="accent" data-build="fill">Let’s Grow Your Practice</Button>
            <Button href="/about" variant="outline" data-build="fill">Read Our Story</Button>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Pill check data-build="fill">Founded by a practicing physician</Pill>
            <Pill check data-build="fill">One-hour response</Pill>
            <Pill check data-build="fill">Clear reporting on every claim</Pill>
          </div>
        </div>

        <div className="flex flex-col gap-6" data-speed="0.94">
          <VideoEmbed
            videoId="I84-XYzKank"
            title="Dr. Huzzaifa Mohammad, Founder and CEO of Credibill RCM"
            data-build="card"
          />
          <Card className="sm:p-8" data-build="card">
            <blockquote className="heading-accent text-xl leading-relaxed sm:text-2xl" data-build="text">
              “I saw what denied claims did to my mother. No doctor should have to practice medicine and fight for
              payment at the same time.”
            </blockquote>
            <div className="mt-6 flex items-center gap-4">
              <div className="icon-well neu-inset-sm" data-build="pop">
                <span className="icon-well-number">HM</span>
              </div>
              <div data-build="fill">
                <p className="heading-5">Dr. Huzzaifa Mohammad</p>
                <Text size="sm">Founder and CEO</Text>
              </div>
            </div>
          </Card>
        </div>
      </Container>

      {/* Background layers that drift with the mouse (styles/hero.css). */}
      <PointerParallax className="hero-backdrop">
        <div className="hero-layer hero-fade hero-wash" data-depth="3" />
        <div className="hero-layer hero-fade hero-wall" data-depth="6" />
        <StripeGlints className="hero-layer" data-depth="6" />
        <div className="hero-layer hero-sun" data-depth="10" />
        <div className="hero-layer" data-depth="16">
          <div className="hero-ring neu-raised-lg" data-build="fill">
            <span className="hero-ring-ticks" />
            <div className="hero-ring-core neu-inset">
              <div className="hero-ring-hands">
                <span className="hero-ring-hand hero-ring-hand-hour" />
                <span className="hero-ring-hand hero-ring-hand-minute" />
                <span className="hero-ring-hand hero-ring-hand-second" />
                <span className="hero-ring-pin" />
              </div>
            </div>
          </div>
        </div>
        <div className="hero-layer" data-depth="22">
          <svg className="hero-pulse" viewBox="0 0 1200 120" preserveAspectRatio="none">
            <path
              className="hero-pulse-path"
              d="M0 70 H430 l22 -8 l16 8 h22 l12 24 l18 -82 l20 96 l14 -38 h28 l20 -12 l20 12 H1200"
              pathLength="1"
              vectorEffect="non-scaling-stroke"
              data-build="draw"
            />
          </svg>
        </div>
      </PointerParallax>
    </Panel>
  );
}
