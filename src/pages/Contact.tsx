import { Clock, Linkedin, Mail, MapPin, Phone } from 'lucide-react'
import { useState } from 'react'
import SectionHeading from '../components/SectionHeading'

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <div className="space-y-16 pb-20">
      <section className="bg-white">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.1fr_0.9fr] md:px-6">
          <div>
            <SectionHeading
              eyebrow="Contact"
              title="Book a consultation with our automation team"
              description="We support enterprise clients with milestone-based consulting and ongoing automation support."
            />
            <div className="mt-6 space-y-4 text-sm text-slate-600">
              <div className="flex items-center gap-3"><Mail className="h-4 w-4" /> hello@aetherautomation.com</div>
              <div className="flex items-center gap-3"><Phone className="h-4 w-4" /> +1 (555) 014-8821</div>
              <div className="flex items-center gap-3"><MapPin className="h-4 w-4" /> 100 Federal Plaza, Suite 2200, New York, NY</div>
              <div className="flex items-center gap-3"><Clock className="h-4 w-4" /> Monday–Friday, 9:00 AM – 6:00 PM ET</div>
              <div className="flex items-center gap-3"><Linkedin className="h-4 w-4" /> LinkedIn Company Page</div>
            </div>
            <div className="mt-8 rounded-3xl border border-slate-200 bg-slate-50 p-6 text-sm text-slate-600">
              <p className="font-semibold text-slate-700">Consultation availability</p>
              <p className="mt-2">Initial consultation slots are available within 5 business days. Expedited requests can be arranged for active engagements.</p>
            </div>
          </div>
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <form
              className="space-y-4"
              onSubmit={(event) => {
                event.preventDefault()
                setSubmitted(true)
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
                <label className="text-xs font-semibold text-slate-600">Services of Interest</label>
                <select className="mt-2 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm">
                  <option>AI workflow automation</option>
                  <option>CRM & API integration</option>
                  <option>Business process optimization</option>
                  <option>AI chatbot deployment</option>
                  <option>Managed support</option>
                </select>
              </div>
              <div>
                <label className="text-xs font-semibold text-slate-600">Project Summary</label>
                <textarea className="mt-2 h-28 w-full rounded-xl border border-slate-200 px-4 py-2 text-sm" placeholder="Briefly describe your automation goals." />
              </div>
              <button className="w-full rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-800" type="submit">
                Submit Request
              </button>
              {submitted ? (
                <p className="text-xs text-emerald-600">Thank you. Your request is in our queue and we will reply within 1 business day.</p>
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
