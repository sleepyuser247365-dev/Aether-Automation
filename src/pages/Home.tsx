import { ArrowRight, BadgeCheck, BarChart3, Building2, Calendar, CheckCircle2, Cpu, FileCheck, LineChart, Lock, Mail, MapPin, Network, Phone, Settings, ShieldCheck, Users, Workflow } from 'lucide-react'
import { useState } from 'react'
import Accordion from '../components/Accordion'
import SectionHeading from '../components/SectionHeading'
import { faqs, industries, services, testimonials } from '../lib/data'
import { NavLink } from 'react-router-dom'

export default function Home() {
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null)
  const [formSubmitted, setFormSubmitted] = useState(false)

  return (
    <div className="space-y-24 pb-20">
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 pb-16 pt-12 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div className="space-y-6">
            <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600">
              <Lock className="h-4 w-4" />
              Trusted AI Automation Consulting
            </span>
            <h1 className="text-4xl font-semibold text-slate-900 md:text-5xl">
              AI Automation Solutions for Modern Businesses
            </h1>
            <p className="text-base text-slate-600 md:text-lg">
              We help companies streamline operations, automate workflows, and integrate AI-powered systems into their
              existing business processes.
            </p>
            <div className="flex flex-wrap gap-4">
              <NavLink
                to="/contact"
                className="inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800"
              >
                Book Consultation
              </NavLink>
              <NavLink
                to="/services"
                className="inline-flex items-center justify-center rounded-full border border-slate-300 px-6 py-3 text-sm font-semibold text-slate-700 transition hover:border-slate-500"
              >
                View Services
              </NavLink>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { label: 'Enterprise-ready delivery', icon: ShieldCheck },
                { label: 'Security-first integrations', icon: Lock },
                { label: 'Operational efficiency gains', icon: LineChart },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3">
                  <item.icon className="h-4 w-4 text-slate-600" />
                  <span className="text-xs font-medium text-slate-600">{item.label}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-white via-slate-50 to-slate-100 p-8 shadow-sm">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">Consultation</span>
                <span className="rounded-full bg-slate-900 px-3 py-1 text-xs text-white">Calendly Style</span>
              </div>
              <h3 className="text-xl font-semibold text-slate-900">Schedule a discovery session</h3>
              <p className="text-sm text-slate-600">
                Meet with a senior automation consultant to map your workflow opportunities and define initial scope.
              </p>
              <div className="space-y-4">
                {['15-min intro call', '30-min workflow review', '60-min system audit'].map((slot) => (
                  <div key={slot} className="flex items-center justify-between rounded-2xl border border-slate-200 bg-white px-4 py-3">
                    <div className="flex items-center gap-3">
                      <Calendar className="h-4 w-4 text-slate-500" />
                      <span className="text-sm font-medium text-slate-700">{slot}</span>
                    </div>
                    <button
                      type="button"
                      className="rounded-full border border-slate-300 px-3 py-1 text-xs font-semibold text-slate-600 transition hover:border-slate-500"
                      onClick={() => setSelectedSlot(slot)}
                    >
                      Select
                    </button>
                  </div>
                ))}
              </div>
              {selectedSlot && (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-700">
                  Selected: {selectedSlot}. A consultant will confirm availability by email.
                </div>
              )}
              <div className="flex items-center gap-3 text-xs text-slate-500">
                <Lock className="h-4 w-4" />
                <span>Confidentiality-first • NDA available upon request</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-12 md:px-6">
          <SectionHeading
            eyebrow="Trusted by operations teams"
            title="Automation aligned with enterprise governance"
            description="We design solutions that are compliant, auditable, and resilient for long-term operational use."
            align="center"
          />
          <div className="mt-10 grid grid-cols-2 gap-4 rounded-3xl border border-slate-200 bg-white p-6 text-center text-xs font-semibold text-slate-500 md:grid-cols-6">
            {['Northwind', 'Crestline', 'Solace', 'Orion', 'Bridgeway', 'Helios'].map((logo) => (
              <div key={logo} className="rounded-xl border border-dashed border-slate-200 px-3 py-4">
                {logo}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Services"
            title="AI automation and integration built for business operations"
            description="Our consulting services focus on operational efficiency, workflow automation, and dependable AI integrations."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {services.slice(0, 4).map((service) => (
              <div key={service.title} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
                    <Workflow className="h-5 w-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900">{service.title}</h3>
                </div>
                <p className="mt-4 text-sm text-slate-600">{service.description}</p>
                <div className="mt-5 flex items-center justify-between text-xs text-slate-500">
                  <span>Timeline: {service.timeline}</span>
                  <NavLink to="/services" className="inline-flex items-center gap-2 text-slate-900">
                    Details <ArrowRight className="h-3 w-3" />
                  </NavLink>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-900 text-white">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 md:grid-cols-3 md:px-6">
          {[
            { icon: Building2, title: 'Enterprise-grade delivery', text: 'Structured project governance, milestone reporting, and clear documentation.' },
            { icon: FileCheck, title: 'Risk-aware implementations', text: 'Security reviews, compliance documentation, and change management support.' },
            { icon: Users, title: 'Cross-functional enablement', text: 'Training and handover sessions for IT, operations, and leadership teams.' },
          ].map((item) => (
            <div key={item.title} className="rounded-3xl border border-white/10 bg-white/5 p-6">
              <item.icon className="h-6 w-6 text-slate-200" />
              <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
              <p className="mt-2 text-sm text-slate-200">{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Industries"
            title="Focused on operational complexity and regulated environments"
            description="We partner with teams that need dependable automation, compliance-friendly AI, and measurable outcomes."
          />
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {industries.map((industry) => (
              <div key={industry} className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3">
                <BadgeCheck className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-slate-700">{industry}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-6xl px-4 py-16 md:px-6">
          <SectionHeading
            eyebrow="Process workflow"
            title="Clear, collaborative delivery model"
            description="A five-step process designed to minimize disruption and maximize operational results."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-5">
            {[
              { icon: Settings, title: 'Discovery', text: 'Consultation and scope alignment.' },
              { icon: Network, title: 'System Audit', text: 'Review data flows, tools, and security.' },
              { icon: Cpu, title: 'Solution Plan', text: 'Define architecture, timeline, and milestones.' },
              { icon: Workflow, title: 'Deploy', text: 'Integration, automation, and QA.' },
              { icon: BarChart3, title: 'Support', text: 'Monitoring, optimization, and reporting.' },
            ].map((step, index) => (
              <div key={step.title} className="rounded-2xl border border-slate-200 bg-white p-4 text-center">
                <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-white">
                  <step.icon className="h-5 w-5" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">Step {index + 1}</p>
                <h4 className="mt-2 text-sm font-semibold text-slate-900">{step.title}</h4>
                <p className="mt-2 text-xs text-slate-600">{step.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto max-w-6xl px-4 md:px-6">
          <SectionHeading
            eyebrow="Testimonials"
            title="Reliable outcomes for operations leaders"
            description="Measured results, documented milestones, and long-term support for business-critical automation."
          />
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <div key={testimonial.name} className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
                <p className="text-sm text-slate-600">“{testimonial.quote}”</p>
                <div className="mt-6">
                  <p className="text-sm font-semibold text-slate-900">{testimonial.name}</p>
                  <p className="text-xs text-slate-500">{testimonial.title}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div>
            <SectionHeading
              eyebrow="FAQ"
              title="Answers for compliance-focused teams"
              description="Transparent engagement structures, clear timelines, and documented delivery." 
            />
            <div className="mt-8">
              <Accordion items={faqs} />
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-slate-900">Consultation readiness checklist</h3>
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              {[
                'Define high-impact workflows for automation.',
                'Identify systems and data sources involved.',
                'Confirm internal compliance requirements.',
                'Align on success metrics and KPIs.',
              ].map((item) => (
                <div key={item} className="flex items-start gap-3">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 text-slate-600" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="mx-auto grid max-w-6xl gap-10 px-4 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Speak with an automation specialist"
              description="Schedule a consultation or request a proposal. We respond within one business day."
            />
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex items-center gap-3"><Mail className="h-4 w-4" /> hello@aetherautomation.com</div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4" /> +1 (555) 014-8821</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4" /> 100 Federal Plaza, Suite 2200, New York, NY</div>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              {[{ label: 'SOC2-aligned', icon: Lock }, { label: 'GDPR-ready', icon: FileCheck }, { label: 'Enterprise SLAs', icon: BadgeCheck }].map(
                (item) => (
                  <span key={item.label} className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs text-slate-600">
                    <item.icon className="h-3 w-3" />
                    {item.label}
                  </span>
                )
              )}
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                setFormSubmitted(true)
              }}
            >
              <div>
                <label className="text-xs font-semibold text-slate-600">Full Name</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm" placeholder="Jane Roberts" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Business Email</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm" placeholder="jane@company.com" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Company</label>
                <input className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm" placeholder="Company name" />
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Project Summary</label>
                <textarea className="mt-2 h-28 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm" placeholder="Briefly describe your automation goals." />
              </div>
              <button className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800" type="submit">
                Request Consultation
              </button>
              {formSubmitted ? (
                <p className="text-xs text-emerald-600">Request received. Our team will respond within 1 business day.</p>
              ) : (
                <p className="text-xs text-slate-500">We respond within 1 business day. NDA available upon request.</p>
              )}
            </form>
          </div>
        </div>
      </section>
    </div>
  )
}
