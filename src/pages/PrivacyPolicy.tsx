import SectionHeading from '../components/SectionHeading'

export default function PrivacyPolicy() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm text-slate-600 md:px-6">
      <SectionHeading
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Aether Automation collects, uses, and safeguards business information."
      />
      <div className="space-y-4">
        <p>We collect business contact information, project details, and operational data solely for consulting delivery and communication purposes.</p>
        <p>Data is processed in accordance with confidentiality obligations, internal security controls, and applicable privacy regulations.</p>
        <p>We never sell or share client information for marketing purposes. Access is limited to authorized consultants and delivery partners.</p>
        <p>Clients may request data access or deletion by contacting privacy@aetherautomation.com.</p>
      </div>
    </div>
  )
}
