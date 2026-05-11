import { Building2, CheckCircle2, FileText, Flag, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const milestones = [
  { year: '2017', title: 'Founded to support enterprise automation initiatives', detail: 'Started as a boutique workflow automation consultancy for regulated industries.' },
  { year: '2019', title: 'Expanded AI integration practice', detail: 'Launched AI integration services focused on CRM and operational tooling.' },
  { year: '2021', title: 'Established managed support offerings', detail: 'Introduced ongoing AI support, monitoring, and maintenance programs.' },
  { year: '2024', title: 'Scaled multi-industry delivery teams', detail: 'Built dedicated pods for financial services, healthcare, and SaaS clients.' },
]

export default function About() {
  return (
    <div className="space-y-20 pb-20">
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div>
            <SectionHeading
              eyebrow="About Aether Automation"
              title="Enterprise-focused AI automation and integration consulting"
              description="We deliver operational automation for businesses that require secure, reliable, and measurable AI implementations."
            />
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <p>
                Aether Automation partners with operations leaders to modernize workflows and integrate AI systems into
                existing business processes. Our consulting team specializes in AI workflow automation, CRM integrations,
                business process optimization, chatbot deployment, API integrations, and operational automation.
              </p>
              <p>
                We align every engagement with security reviews, compliance documentation, and enterprise change
                management protocols to ensure adoption and sustainability.
              </p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-slate-50 p-6">
            <div className="space-y-4 text-sm text-slate-700">
              {[
                { icon: ShieldCheck, label: 'SOC2-aligned delivery practices' },
                { icon: FileText, label: 'Documentation-first consulting' },
                { icon: Building2, label: 'Enterprise governance support' },
                { icon: Flag, label: 'Dedicated compliance reviews' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                  <item.icon className="h-4 w-4 text-slate-600" />
                  <span>{item.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Why Businesses Choose Us"
            title="Operational expertise with dependable execution"
            description="Every engagement is grounded in measurable outcomes, enterprise readiness, and clear communication."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {[
              { icon: CheckCircle2, title: 'Milestone-based delivery', text: 'Engagements are structured with clear deliverables, timelines, and governance checkpoints.' },
              { icon: ShieldCheck, title: 'Risk-aware automation', text: 'We evaluate controls, access policies, and audit requirements before deployment.' },
              { icon: Building2, title: 'Enterprise collaboration', text: 'We partner with IT and operations leaders to ensure long-term ownership and adoption.' },
            ].map((item) => (
              <div key={item.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <item.icon className="h-5 w-5 text-slate-700" />
                <h3 className="mt-4 text-lg font-semibold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="Company History"
            title="Built on long-term consulting partnerships"
            description="A timeline of growth focused on operational automation and AI integration." 
          />
          <div className="mt-10 space-y-6">
            {milestones.map((item) => (
              <div key={item.year} className="grid gap-6 rounded-3xl border border-slate-200 bg-white p-6 md:grid-cols-[120px_1fr]">
                <div className="text-sm font-semibold text-slate-500">{item.year}</div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm text-slate-600">{item.detail}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
