import Link from "next/link";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

/*
  One practice in the specialty finder, from styles/specialties.css.
  `category` is the filter it belongs to; the finder also searches the
  category, tag, title and text.

  Usage: <SpecialtyCard category="Therapy" tag="Timed Unit Care" title="Physical Therapy" text="..." />
*/
export default function SpecialtyCard({ category, tag, title, text }) {
  return (
    <Card
      as="article"
      className="specialty-card"
      data-specialty={category}
      data-search={`${category} ${tag} ${title} ${text}`.toLowerCase()}
      data-build="card"
    >
      <div className="flex flex-col items-start gap-3">
        <p className="eyebrow">{category}</p>
        <span className="specialty-card-tag neu-inset-sm">{tag}</span>
      </div>
      <h3 className="heading-5 mt-5">{title}</h3>
      <Text size="sm" className="mt-2">{text}</Text>
      <div className="specialty-card-footer">
        <span className="specialty-card-verified">
          <Icon name="shield-check" size={18} />
          Verified Rules
        </span>
        <Link href="/audit" className="text-link">
          Request Audit
          <Icon name="arrow-right" size={16} motion="nudge" />
        </Link>
      </div>
    </Card>
  );
}
