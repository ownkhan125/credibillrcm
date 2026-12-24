import Link from "next/link";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

/*
  One service on the Services page: icon, number, tags, title, text, the
  key deliverables in a pressed-in list and a link to the free audit.
  `id` lets other pages link straight to the card (/services#coding).

  Usage:
    <ServiceDetailCard
      id="billing-analytics" number="01" icon="bar-chart"
      tags={["Root-Cause Intelligence", "1-Hour SLA"]}
      title="Billing Analytics" text="..."
      deliverables={["Root-cause denial classification", "..."]}
    />
*/
export default function ServiceDetailCard({ id, number, icon, tags, title, text, deliverables }) {
  return (
    <Card as="article" id={id} className="service-detail" data-build="card">
      <div className="flex items-start justify-between gap-4">
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" data-build="icon" />
        </span>
        <span className="service-number" data-build="pop">{number}</span>
      </div>
      <div className="mt-6 flex flex-wrap gap-3">
        {tags.map((tag) => (
          <Pill key={tag} variant="raised" data-build="fill">{tag}</Pill>
        ))}
      </div>
      <h3 className="heading-4 mt-6" data-build="spotlight">{title}</h3>
      <Text className="mt-3" data-build="text">{text}</Text>
      <div className="service-detail-deliverables neu-inset-sm mt-6">
        <p className="eyebrow">Key deliverables:</p>
        <ul className="mt-4 flex flex-col gap-3">
          {deliverables.map((item) => (
            <li key={item} className="check-item" data-build="fill">
              <span className="pill-icon">
                <Icon name="check" size={18} />
              </span>
              {item}
            </li>
          ))}
        </ul>
      </div>
      <div className="mt-auto pt-8" data-build="fill">
        <Link href="/audit" className="text-link">
          Audit this service for your practice
          <Icon name="arrow-right" size={18} motion="nudge" />
        </Link>
      </div>
    </Card>
  );
}
