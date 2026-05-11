import SectionHeading from '../components/SectionHeading'

export default function TermsOfService() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm text-slate-600 md:px-6">
      <SectionHeading
        eyebrow="Legal"
        title="Terms of Service"
        description="Professional service terms for AI automation consulting engagements."
      />
      <div className="space-y-4">
        <p>Engagements are governed by signed statements of work outlining project scope, timelines, and deliverables.</p>
        <p>All consulting services are delivered digitally through secure collaboration tools and remote implementation.</p>
        <p>Clients are responsible for providing timely access to systems, data, and stakeholders required for delivery.</p>
        <p>Support response times and escalation procedures are defined in project agreements and managed services addenda.</p>
      </div>
    </div>
  )
}
