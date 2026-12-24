import Link from "next/link";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

/*
  A specialty we know in particular depth: icon, name, "Core depth" label,
  text and a link to audit its claims.

  Usage: <CoreSpecialtyCard icon="brain" title="Psychiatry" text="..." />
*/
export default function CoreSpecialtyCard({ icon, title, text }) {
  return (
    <Card as="article" className="flex flex-col gap-6 sm:p-8" data-build="card">
      <div className="flex items-start justify-between gap-4">
        <span className="icon-well neu-inset-sm">
          <Icon name={icon} size={22} motion="draw" data-build="icon" />
        </span>
        <Pill variant="raised" check data-build="fill">Core depth</Pill>
      </div>
      <div>
        <h3 className="heading-4" data-build="spotlight">{title}</h3>
        <Text className="mt-3" data-build="text">{text}</Text>
      </div>
      <div className="mt-auto" data-build="fill">
        <Link href="/audit" className="text-link">
          Audit my {title} claims
          <Icon name="arrow-right" size={18} motion="nudge" />
        </Link>
      </div>
    </Card>
  );
}
