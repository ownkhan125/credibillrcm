import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Button from "@/components/ui/Button";
import HorizontalScroll from "@/components/animations/HorizontalScroll";
import Icon from "@/components/ui/Icon";
import ServiceCard from "@/components/sections/home/ServiceCard";

/*
  Services in the order a claim meets them (styles/hscroll.css). On desktop
  a camera pan: the section pins and the wall turns to the right. On phones
  and tablets a short list of compact cards.
  No rise entrance: a scaled parent would move the pinned wall off its start.
  No wall trim: its side rails would stand still while the wall pans.
  The pan runs inside a frame (rails above and below, corners) and starts
  next to the route of the claim (shown from xl up).
*/
export default function ServicesSection() {
  return (
    <Panel id="services" entrance="none" trim={false}>
      <HorizontalScroll>
        <div className="hscroll-rail neu-raised-sm" aria-hidden="true" />
        <div className="hscroll-viewport">
          <div className="hscroll-scene" data-hscroll-track>
            <div className="hscroll-intro">
              <div>
                <SectionHeader
                  eyebrow="What we do"
                  title={<>One accountable team for your <span className="heading-accent">entire revenue cycle.</span></>}
                  plainTitle
                />
                <div className="mt-8" data-build="fill">
                  <Button href="/services" variant="outline">Explore All Services</Button>
                </div>
              </div>
              <div className="hscroll-route neu-inset" aria-hidden="true">
                <p className="eyebrow">The route of a claim</p>
                <ol className="hscroll-route-list">
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">01</span><Icon name="headset" size={16} data-build="icon" />Virtual Front Desk</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">02</span><Icon name="user-check" size={16} data-build="icon" />Eligibility & Prior Authorization</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">03</span><Icon name="id-card" size={16} data-build="icon" />Credentialing & Enrollment</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">04</span><Icon name="code" size={16} data-build="icon" />Medical Coding</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">05</span><Icon name="receipt" size={16} data-build="icon" />Medical Billing</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">06</span><Icon name="shield-check" size={16} data-build="icon" />Denial Management</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">07</span><Icon name="trending-up" size={16} data-build="icon" />A/R Recovery</li>
                  <li className="hscroll-route-item" data-build="fill"><span className="hscroll-route-number">08</span><Icon name="bar-chart" size={16} data-build="icon" />Reporting & Analytics</li>
                </ol>
                <p className="hscroll-route-hint small-text" data-build="fill">Scroll to follow the claim <Icon name="arrow-right" size={16} /></p>
              </div>
            </div>
            <div className="hscroll-gallery">
              <ServiceCard number="01" icon="headset" title="Virtual Front Desk" text="Trained support for scheduling, calls and patient intake." />
              <ServiceCard number="02" icon="user-check" title="Eligibility & Prior Authorization" text="Fewer surprises before the patient arrives." />
              <ServiceCard number="03" icon="id-card" title="Credentialing & Enrollment" text="Payer applications, revalidations and status tracking." />
              <ServiceCard number="04" icon="code" title="Medical Coding" text="CPT, ICD-10 and modifier review that reflects the care you documented." />
              <ServiceCard number="05" icon="receipt" title="Medical Billing" text="Clean claims, submitted and followed through to payment." />
              <ServiceCard number="06" icon="shield-check" title="Denial Management" text="Root-cause fixes and timely appeals." />
              <ServiceCard number="07" icon="trending-up" title="A/R Recovery" text="Focused follow-up on unpaid and aging claims." />
              <ServiceCard number="08" icon="bar-chart" title="Reporting & Analytics" text="Plain-language visibility into what is getting paid and what is not." />
            </div>
          </div>
          <span className="hscroll-corners" aria-hidden="true" />
        </div>
        <div className="hscroll-rail neu-raised-sm" aria-hidden="true" />
      </HorizontalScroll>
    </Panel>
  );
}
