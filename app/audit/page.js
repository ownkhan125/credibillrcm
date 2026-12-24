import AuditHeroSection from "@/components/sections/audit/AuditHeroSection";
import GiftSection from "@/components/sections/audit/GiftSection";
import AuditFormSection from "@/components/sections/audit/AuditFormSection";
import AuditClosingSection from "@/components/sections/audit/AuditClosingSection";

export const metadata = {
  title: "A Free Billing Audit – A Gift From One Doctor to Another | CrediBill RCM",
  description:
    "Dr. Huzzaifa Mohammad offers a free, no-obligation billing audit. We review your clearinghouse reports, coding patterns and payer rejections, then show you what’s recoverable – yours to keep whether or not you work with us.",
  openGraph: {
    title: "A Free Billing Audit – A Gift From One Doctor to Another | CrediBill RCM",
    description:
      "A complimentary, no-obligation billing audit from Dr. Huzzaifa. See exactly what your billing isn’t telling you – and keep the findings either way.",
  },
};

export default function AuditPage() {
  return (
    <>
      <AuditHeroSection />
      <GiftSection />
      <AuditFormSection />
      <AuditClosingSection />
    </>
  );
}
