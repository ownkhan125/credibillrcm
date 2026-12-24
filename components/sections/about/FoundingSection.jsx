import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Icon from "@/components/ui/Icon";

export default function FoundingSection() {
  return (
    <Panel id="founding">
      <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="flex flex-col gap-6 lg:col-span-5">
          <SectionHeader
            eyebrow="Credibill RCM is born"
            title={<>Physician perspective meets <span className="heading-accent">billing expertise.</span></>}
          />
          <Text size="lg" data-build="text">
            Dr. Huzzaifa brought the physician’s perspective, and his partners brought the billing expertise. Together,
            they founded Credibill RCM LLC in McKinney, Texas.
          </Text>
        </div>
        <Card variant="inset" className="flex flex-col gap-6 sm:p-10 lg:col-span-7" data-build="card">
          <Text size="lg" data-build="text">
            They built it around everything he had wished for during all those years of switching billers:
          </Text>
          <ul className="flex flex-col gap-4">
            {[
              "A real person who answers, not a ticket queue",
              "Clear reports that explain what was paid, what was denied and why",
              "An owner and a next step for every denied claim",
              "Honest pricing with no hidden fees",
              "A team that understands the medicine behind the claim",
            ].map((item) => (
              <li key={item} className="check-item text-lg" data-build="fill">
                <span className="pill-icon">
                  <Icon name="check" size={20} />
                </span>
                {item}
              </li>
            ))}
          </ul>
          <p className="heading-accent text-xl leading-snug sm:text-2xl" data-build="text">
            Their standard is simple: treat every practice like family, and every claim like it matters.
          </p>
        </Card>
      </Container>
    </Panel>
  );
}
