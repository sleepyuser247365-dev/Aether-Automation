import { Clock, FileCheck, HandCoins, ShieldCheck } from 'lucide-react'
import SectionHeading from '../components/SectionHeading'
import { services } from '../lib/data'

export default function Services() {
  return (
    <div className="space-y-16 pb-20">
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Services"
            title="AI integration services designed for operational scale"
            description="Each service includes defined deliverables, measurable outcomes, and enterprise-ready documentation."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-600">{service.description}</p>
                <div className="mt-5 space-y-3 text-sm text-slate-600">
                  <div className="flex items-center gap-2">
                    <FileCheck className="h-4 w-4 text-slate-500" />
                    <span className="font-medium text-slate-700">Deliverables:</span>
                    <span>{service.deliverables.join(', ')}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Clock className="h-4 w-4 text-slate-500" />
                    <span className="font-medium text-slate-700">Estimated timeline:</span>
                    <span>{service.timeline}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <ShieldCheck className="h-4 w-4 text-slate-500" />
                    <span className="font-medium text-slate-700">Business benefits:</span>
                    <span>{service.benefits}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Engagement model"
            title="Milestone-based consulting and managed support"
            description="We offer project-based implementation services with optional ongoing retainers for monitoring and optimization."
          />
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: HandCoins, title: 'Project delivery', text: 'Fixed-scope phases with documented deliverables and acceptance criteria.' },
              { icon: ShieldCheck, title: 'Managed support', text: 'Monthly retainers for monitoring, model updates, and SLA-backed response times.' },
              { icon: FileCheck, title: 'Compliance documentation', text: 'Operational handover packs, audit trails, and governance checklists.' },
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
    </div>
  )
}
