import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Avatar from "@/components/ui/Avatar";
import Timeline from "@/components/ui/Timeline";
import TimelineStep from "@/components/ui/TimelineStep";

export default function SearchSection() {
  return (
    <Panel id="search">
      <Container>
        <SectionHeader
          eyebrow="The search for a better biller"
          title={<>He switched again. And again. <span className="heading-accent">Different companies, same pattern.</span></>}
          text="Dr. Huzzaifa did what most doctors do. He went looking for someone better."
        />
        <Timeline className="mt-14">
          <TimelineStep
            number="1"
            title="First came in-house billers."
            text="Some were hardworking but stretched too thin. Others didn’t know the payer rules well enough. When one left, the knowledge left too, and the claims piled up again."
          />
          <TimelineStep
            number="2"
            title="Next came outsourced billing companies."
            text="Each one promised fewer denials and faster payments. Each one started with confident sales calls and polished proposals. Then the reports got vague, the response times got longer, and denied claims sat on a list with no owner and no next step."
          />
          <TimelineStep
            number="3"
            title="Then he started hearing the same story."
            text="He switched again. And again. Different companies, same pattern. Nobody explained what was really happening, and no one treated the claims like they mattered."
          />
        </Timeline>
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-center">
          <Text size="lg" className="lg:col-span-6" data-build="text">
            He started hearing it from other doctors in his extended family too. Different specialties. Different payers.
            The same frustration. That’s when he realized the problem wasn’t one bad biller. Too many billing companies
            simply didn’t understand what a denied claim means to a physician: a patient who was cared for, a doctor who
            wasn’t paid and a practice carrying the cost.
          </Text>
          <Card as="figure" className="flex flex-col gap-6 sm:p-10 lg:col-span-6" data-build="card">
            <blockquote className="heading-accent text-xl leading-relaxed sm:text-2xl" data-build="text">
              “I stopped looking for a billing company that would just process claims. I started looking for people who
              would fight for them.”
            </blockquote>
            <figcaption className="flex items-center gap-4" data-build="fill">
              <Avatar src="/images/team/huzzaifa-mohammad.jpg" />
              <span>
                <span className="heading-5 block">Dr. Huzzaifa Mohammad</span>
                <span className="small-text">Founder and CEO</span>
              </span>
            </figcaption>
          </Card>
        </div>
      </Container>
    </Panel>
  );
}
