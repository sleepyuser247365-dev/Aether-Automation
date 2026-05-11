import SectionHeading from '../components/SectionHeading'

export default function RefundPolicy() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm text-slate-600 md:px-6">
      <SectionHeading
        eyebrow="Legal"
        title="Refund Policy"
        description="Transparent refund terms for milestone-based consulting services."
      />
      <div className="space-y-4">
        <p>Aether Automation provides professional consulting services delivered digitally on a milestone basis.</p>
        <p>Payments are associated with defined project milestones. Completed milestones and delivered work products are non-refundable.</p>
        <p>If a project is paused or canceled before a milestone begins, prepaid fees for that milestone may be refunded upon written request.</p>
        <p>Managed support retainers are billed monthly and may be canceled with 30 days written notice. Unused prepaid support time is not refundable.</p>
        <p>Support requests receive an initial response within one business day under standard service-level commitments.</p>
      </div>
    </div>
  )
}
