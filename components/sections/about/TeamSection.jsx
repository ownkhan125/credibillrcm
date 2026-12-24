import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import TeamMemberCard from "@/components/sections/about/team/TeamMemberCard";

export default function TeamSection() {
  return (
    <Panel id="team">
      <Container>
        <SectionHeader
          eyebrow="Meet the team"
          title={<>The people behind <span className="heading-accent">every claim.</span></>}
          text="No overseas call-center handoffs. You know exactly who is responsible for your money."
        />
        <div className="mt-14 grid gap-8 lg:grid-cols-2 xl:grid-cols-6">
          <TeamMemberCard
            className="lg:col-span-2 xl:col-span-6"
            photo="/images/team/huzzaifa-mohammad.jpg"
            name="Dr. Huzzaifa"
            role="Founder & Chief Executive Officer (CEO)"
            bio="A practicing dermatologist who witnessed firsthand how inefficient billing drained his mother’s psychiatric practice. That frustration became a mission — to build a billing partner that relentlessly pursues every dollar owed to independent healthcare providers."
          />
          <TeamMemberCard
            className="xl:col-span-3"
            photo="/images/team/hanzallah-abdullah.jpg"
            name="Hanzallah Abdullah"
            role="Director of Business Development"
            bio="Drives business expansion and practice partnerships across all 50 states. Helps independent medical groups diagnose revenue leakage and scale collections through tailored RCM workflows."
          />
          <TeamMemberCard
            className="xl:col-span-3"
            photo="/images/team/babar-hussain.jpg"
            name="Babar Hussain"
            role="Director Sales & Growth"
            bio="Spearheads practice expansion and strategic provider alliances across primary care and specialty medical groups nationwide. Dedicated to diagnosing workflow bottlenecks and scaling revenue for independent practices."
          />
          <TeamMemberCard
            className="xl:col-span-3"
            photo="/images/team/hashim-nadeem.jpg"
            name="Hashim Nadeem"
            role="Director of Client Relations"
            bio="Deep expertise in denial management, revenue cycle optimization, and compliance. Has led numerous billing turnarounds, transforming collection rates from under 40% to over 98% through smart workflows and relentless follow-up."
          />
          <TeamMemberCard
            className="xl:col-span-3"
            photo="/images/team/usama-aftab.jpg"
            name="Usama Aftab"
            role="Director of Revenue Cycle Management"
            bio="A strategic leader in financial systems and healthcare billing operations. Ensures fiscal discipline while scaling service excellence, aligning practice profitability with physician peace of mind."
          />
        </div>
      </Container>
    </Panel>
  );
}
