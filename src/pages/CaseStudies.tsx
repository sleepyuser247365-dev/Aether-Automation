import { BarChart3, FileCheck, LineChart, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { caseStudies } from '../lib/data'

export default function CaseStudies() {
  return (
    <div className="space-y-16 pb-20">
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Case studies"
            title="Realistic automation outcomes for enterprise teams"
            description="Examples of consulting engagements focused on workflow automation, integration, and operational efficiency."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {caseStudies.map((study) => (
              <div key={study.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-slate-900">{study.title}</h3>
                  <span className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
                    {study.industry}
                  </span>
                </div>
                <div className="mt-4 space-y-3 text-sm text-slate-600">
                  <p><span className="font-semibold text-slate-700">Challenge:</span> {study.challenge}</p>
                  <p><span className="font-semibold text-slate-700">Solution:</span> {study.solution}</p>
                  <p><span className="font-semibold text-slate-700">Outcome:</span> {study.outcome}</p>
                  <p><span className="font-semibold text-slate-700">Technologies:</span> {study.technologies.join(', ')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Outcome metrics"
            title="Measured improvements that leadership can trust"
            description="We focus on operational KPIs that support compliance, service quality, and reliable automation." 
          />
          <div className="mt-8 grid gap-6 md:grid-cols-4">
            {[
              { icon: LineChart, label: '30-50% cycle time reduction' },
              { icon: BarChart3, label: '25% increase in automation coverage' },
              { icon: ShieldCheck, label: 'Audit-ready documentation packages' },
              { icon: FileCheck, label: 'SLA-backed support response' },
            ].map((item) => (
              <div key={item.label} className="rounded-3xl border border-slate-200 bg-white p-5 text-sm text-slate-600">
                <item.icon className="h-5 w-5 text-slate-700" />
                <p className="mt-4 font-medium text-slate-700">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
