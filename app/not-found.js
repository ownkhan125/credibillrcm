import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

export const metadata = {
  title: "Page not found | Credibill RCM",
};

export default function NotFound() {
  return (
    <PageHero title="Page not found" text="The page you’re looking for doesn’t exist or has been moved.">
      <Button href="/" variant="accent" data-build="fill">Go home</Button>
    </PageHero>
  );
}
