"use client";
import PageHero from "@/components/ui/PageHero";
import Button from "@/components/ui/Button";

// Shown when a page fails to render. `retry` loads the page again.
export default function PageError({ retry }) {
  return (
    <PageHero title="This page didn’t load" text="Something went wrong on our end. You can try refreshing or head back home.">
      <Button variant="accent" onClick={() => retry()} data-build="fill">Try again</Button>
      <Button href="/" variant="outline" data-build="fill">Go home</Button>
    </PageHero>
  );
}
