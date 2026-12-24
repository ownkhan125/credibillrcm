import PointerParallax from "@/components/animations/PointerParallax";
import StripeGlints from "@/components/animations/StripeGlints";

/*
  Animated background of a hero, from styles/hero.css. Layers that drift
  with the mouse: color wash, pinstripe wall with running lights, sunlight
  beams, a watch-like ring and an ECG pulse line that draws itself.
  Put it as the last child of a <Panel className="hero-panel">.

  Usage: <HeroBackdrop />
*/
export default function HeroBackdrop() {
  return (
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
  );
}
