import ColorsSection from "@/components/sections/style-guide/ColorsSection";
import TypographySection from "@/components/sections/style-guide/TypographySection";
import ButtonsSection from "@/components/sections/style-guide/ButtonsSection";
import SurfacesSection from "@/components/sections/style-guide/SurfacesSection";
import FormSection from "@/components/sections/style-guide/FormSection";
import DarkSection from "@/components/sections/style-guide/DarkSection";

export const metadata = {
  title: "Style guide | CrediBill RCM",
  description: "Internal preview of the neumorphic theme.",
  robots: { index: false, follow: false },
};

export default function StyleGuidePage() {
  return (
    <>
      <ColorsSection />
      <TypographySection />
      <ButtonsSection />
      <SurfacesSection />
      <FormSection />
      <DarkSection />
    </>
  );
}
