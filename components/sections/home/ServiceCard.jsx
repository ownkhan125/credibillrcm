import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

/*
  One service: a compact card on phones and tablets, a landscape tile hung on the
  services wall on desktop (styles/hscroll.css).
  The title is always shown. <HorizontalScroll> draws its icon and reveals
  its text while the camera reaches it, then lights it (gold number).
  `icon` is an <Icon> name.

  Usage: <ServiceCard number="01" icon="headset" title="Virtual Front Desk" text="..." />
*/
export default function ServiceCard({ number, icon, title, text }) {
  return (
    <Card as="article" className="service-slide" data-hscroll-item>
      <div className="service-slide-head">
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" />
        </span>
        <span className="service-slide-number" aria-hidden="true">{number}</span>
      </div>
      <div className="service-slide-body">
        <h3 className="heading-5 service-slide-title">{title}</h3>
        <Text className="service-slide-text" data-reveal>{text}</Text>
      </div>
    </Card>
  );
}
