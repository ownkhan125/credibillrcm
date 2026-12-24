import PageHero from "@/components/ui/PageHero";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Text from "@/components/ui/Text";
import Avatar from "@/components/ui/Avatar";

export default function AuditHeroSection() {
  return (
    <PageHero
      eyebrow="A Free Gift, From One Doctor to Another"
      title={<>Let me show you what your billing <span className="heading-accent">isn’t telling you.</span></>}
      text="I’ve been where you are. My own family’s practice lost revenue to denied claims that nobody explained and aging claims that nobody chased. So I want to give you what I wish someone had given us: a clear, honest look at where your money is going."
      aside={
        <Card className="flex flex-col gap-6 sm:p-8" data-build="card">
          <Text data-build="text">
            Our team will review your clearinghouse reports, coding patterns and payer rejections, then walk you through
            exactly what’s recoverable and what’s been slipping through the cracks. There’s no cost, no obligation and no
            pressure to switch. It’s just one doctor helping another see the full picture.
          </Text>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-4" data-build="fill">
              <Avatar src="/images/team/huzzaifa-mohammad.jpg" />
              <span>
                <span className="heading-5 block">Dr. Huzzaifa Mohammad</span>
                <span className="small-text">Founder, Credibill RCM</span>
              </span>
            </div>
            <div className="flex flex-wrap gap-3">
              <Pill variant="raised" data-build="fill">$0 · Free</Pill>
              <Pill check variant="raised" data-build="fill">No obligation</Pill>
            </div>
          </div>
        </Card>
      }
    />
  );
}
