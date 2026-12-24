import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Pill from "@/components/ui/Pill";
import Avatar from "@/components/ui/Avatar";

export default function AboutHeroSection() {
  return (
    <PageHero
      eyebrow="Our Story"
      title={<>A doctor went looking for a billing partner he could trust. <span className="heading-accent">When he couldn’t find one, he built it.</span></>}
      text="Credibill RCM began with a family, a stack of denied claims and one question: why should doctors have to fight to be paid for care they have already given?"
      aside={
        <Card className="flex flex-col gap-5 sm:w-fit sm:flex-row sm:items-center sm:pr-12" data-build="card">
          <Avatar src="/images/team/huzzaifa-mohammad.jpg" size="lg" data-build="pop" />
          <div className="flex flex-col items-start gap-2">
            <p className="heading-4">Dr. Huzzaifa Mohammad</p>
            <p className="eyebrow">Founder & Chief Executive Officer</p>
            <Pill check variant="raised" className="mt-2">Practicing MD</Pill>
          </div>
        </Card>
      }
    >
      <Button href="/audit" variant="accent" data-build="fill">Let’s Grow Your Practice</Button>
    </PageHero>
  );
}
