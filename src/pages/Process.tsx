import { ArrowRight, CheckCircle2, FileSearch, Layers, Settings2, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'

const steps = [
  {
    title: 'Discovery Consultation',
    detail: 'Initial consultation to understand goals, constraints, and desired outcomes.',
    deliverables: ['Stakeholder interviews', 'Opportunity assessment', 'Preliminary scope'],
    icon: FileSearch,
  },
  {
    title: 'System Audit',
    detail: 'Evaluate existing systems, data flows, and security policies.',
    deliverables: ['System inventory', 'Integration readiness report', 'Compliance review'],
    icon: ShieldCheck,
  },
  {
    title: 'Solution Planning',
    detail: 'Define architecture, timeline, and implementation milestones.',
    deliverables: ['Project roadmap', 'Automation blueprint', 'Change management plan'],
    icon: Layers,
  },
  {
    title: 'Integration & Deployment',
    detail: 'Implement AI workflows, integrations, and testing protocols.',
    deliverables: ['Automation build', 'UAT sessions', 'Launch checklist'],
    icon: Settings2,
  },
  {
    title: 'Ongoing Support',
    detail: 'Monitoring, optimization, and reporting for continuous improvement.',
    deliverables: ['Performance dashboards', 'Quarterly optimization', 'SLA support'],
    icon: CheckCircle2,
  },
]

export default function Process() {
  return (
    <div className="space-y-16 pb-20">
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Client workflow"
            title="A clear, dependable five-step process"
            description="We follow structured delivery stages that align with enterprise project governance."
          />
          <div className="mt-10 grid gap-6">
            {steps.map((step, index) => (
              <div key={step.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div className="flex items-center gap-4">
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-900 text-white">
                      <step.icon className="h-6 w-6" />
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Step {index + 1}</p>
                      <h3 className="text-lg font-semibold text-slate-900">{step.title}</h3>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-slate-500">
                    <span>Milestone complete</span>
                    <ArrowRight className="h-3 w-3" />
                  </div>
                </div>
                <p className="mt-4 text-sm text-slate-600">{step.detail}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {step.deliverables.map((item) => (
                    <span key={item} className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
