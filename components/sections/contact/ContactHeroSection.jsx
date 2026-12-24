import PageHero from "@/components/ui/PageHero";
import BookingButton from "@/components/ui/BookingButton";
import { BOOKING_CALENDAR_URL } from "@/lib/settings";

export default function ContactHeroSection() {
  return (
    <PageHero
      eyebrow="1-Hour Client Response Policy"
      title={<>Direct access to people <span className="heading-accent">who know your practice.</span></>}
      text="No endless phone menus or generic support tickets. Reach out and connect directly with our Texas-based billing directors."
    >
      <BookingButton src={BOOKING_CALENDAR_URL} variant="accent" autoOpen>Book a 15-minute call</BookingButton>
    </PageHero>
  );
}
