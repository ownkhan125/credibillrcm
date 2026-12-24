import Container from "@/components/ui/Container";
import Panel from "@/components/ui/Panel";
import SectionHeader from "@/components/ui/SectionHeader";
import Card from "@/components/ui/Card";
import Text from "@/components/ui/Text";
import Button from "@/components/ui/Button";
import SpecialtyFinder from "@/components/sections/specialties/finder/SpecialtyFinder";
import SpecialtyCard from "@/components/sections/specialties/finder/SpecialtyCard";

export default function PracticesSection() {
  return (
    <Panel id="practices">
      <Container>
        <SectionHeader
          eyebrow="Complete Practice Coverage"
          title={<>27 Specialty Practices <span className="heading-accent">We Support</span></>}
          text="Click any practice to review dedicated billing rules, modifier controls, and compliance features."
        />
        <div className="mt-12">
          <SpecialtyFinder
            placeholder="Search practice or CPT code..."
            filters={["All", "Specialty Care", "Surgical", "Primary Care", "Behavioral", "Therapy", "Immediate Care", "Diagnostic"]}
            empty={
              <Card variant="inset" className="mt-10 flex flex-col items-center px-6 py-12 text-center sm:px-12">
                <h3 className="heading-4">No matching specialty found</h3>
                <Text className="mt-3 max-w-2xl">
                  Don’t see your exact practice listed? CrediBill RCM manages billing for every independent medical
                  specialty across all 50 states.
                </Text>
                <Button href="/contact" className="mt-8">Talk to a Specialty Biller</Button>
              </Card>
            }
          >
            <SpecialtyCard category="Behavioral" tag="High Denial Recovery" title="Mental & Behavioral Health" text="Psychiatry, therapy, telehealth & mental health carve-outs." />
            <SpecialtyCard category="Specialty Care" tag="Capitation Expert" title="Nephrology" text="ESRD capitation, dialysis & CKD care management." />
            <SpecialtyCard category="Specialty Care" tag="Complex Prior Auth" title="Cardiology" text="Diagnostics, cath procedures & cardiac device monitoring." />
            <SpecialtyCard category="Primary Care" tag="High Volume" title="Internal Medicine & Primary Care" text="E/M leveling, wellness visits, CCM & remote patient monitoring (RPM)." />
            <SpecialtyCard category="Primary Care" tag="Medicaid & CHIP" title="Pediatrics" text="Well-child visits, vaccines (VFC) & Medicaid/CHIP care." />
            <SpecialtyCard category="Surgical" tag="High-Value Claims" title="Orthopedics & Spine" text="Surgery, joint injections, fracture care & DME claim recovery." />
            <SpecialtyCard category="Therapy" tag="Timed Unit Care" title="Physical Therapy" text="8-minute rule compliance, timed codes & threshold tracking." />
            <SpecialtyCard category="Therapy" tag="Medicare AT/GA" title="Chiropractic" text="Medicare AT/GA modifiers, active maintenance & personal injury (PI) cases." />
            <SpecialtyCard category="Immediate Care" tag="Same-Day Turnaround" title="Urgent Care" text="High-volume clinics, point-of-care lab testing & X-ray billing." />
            <SpecialtyCard category="Specialty Care" tag="ASC & Screening" title="Gastroenterology" text="Colonoscopy, endoscopy, sedation & ASC facility billing." />
            <SpecialtyCard category="Specialty Care" tag="Interventional" title="Pain Management" text="Epidurals, facet joint injections, RFAs & urine drug screens." />
            <SpecialtyCard category="Specialty Care" tag="Global Care" title="OB/GYN" text="Global maternity care, pelvic ultrasounds & gynecology procedures." />
            <SpecialtyCard category="Surgical" tag="Founder’s Specialty" title="Dermatology & Mohs" text="Biopsies, excisions, Mohs surgery & modifier 25/59 unbundling defense." />
            <SpecialtyCard category="Specialty Care" tag="Diagnostic Testing" title="Neurology" text="EEG, EMG, nerve conduction studies & therapeutic Botox." />
            <SpecialtyCard category="Specialty Care" tag="Sleep & PFT" title="Pulmonology & Sleep" text="PFTs, bronchoscopy, polysomnography sleep studies & critical care." />
            <SpecialtyCard category="Specialty Care" tag="Infusion & J-Codes" title="Oncology & Infusion" text="Chemotherapy administration, therapeutic infusion & drug unit audits." />
            <SpecialtyCard category="Specialty Care" tag="Procedures" title="Urology" text="Cystoscopy, prostate biopsy, urodynamics & outpatient surgery." />
            <SpecialtyCard category="Specialty Care" tag="DME & Surgery" title="Podiatry & Wound Care" text="Routine foot care coverage rules, wound care & DME billing." />
            <SpecialtyCard category="Dental & Oral" tag="Cross-Billing" title="Dentistry & Oral Surgery" text="Medical cross-billing for dental trauma, sleep apnea & oral surgery." />
            <SpecialtyCard category="Home & Facility" tag="NOA & Episodes" title="Home Health & Hospice" text="Home health 30-day episodes, hospice periods & face-to-face encounters." />
            <SpecialtyCard category="Specialty Care" tag="PIP & Liens" title="Auto No-Fault & PI" text="Auto accident claims, Personal Injury Protection (PIP) & coordination of benefits." />
            <SpecialtyCard category="Specialty Care" tag="CGM & Chronic" title="Endocrinology" text="Diabetes management, continuous glucose monitoring (CGM) & hormone therapies." />
            <SpecialtyCard category="Specialty Care" tag="Biologics" title="Rheumatology" text="Infusion therapy, biologics, joint aspirations & autoimmune care." />
            <SpecialtyCard category="Surgical" tag="Sinus & Audiology" title="ENT (Otolaryngology)" text="Sinus surgery, audiology testing, ENT procedures & allergy therapy." />
            <SpecialtyCard category="Specialty Care" tag="IV Care" title="Infectious Disease" text="Long-term outpatient IV care, infusion therapy & HIV management." />
            <SpecialtyCard category="Diagnostic" tag="TC/26 Modifiers" title="Pathology & Laboratories" text="Reference labs, surgical pathology TC/26 modifiers & molecular diagnostics." />
            <SpecialtyCard category="Virtual" tag="POS 02/10 Rules" title="Telehealth & Virtual Care" text="Virtual visits, POS 02/10 modifiers & state/payer-specific telehealth rules." />
          </SpecialtyFinder>
        </div>
      </Container>
    </Panel>
  );
}
