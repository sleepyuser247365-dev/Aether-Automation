import { Linkedin, Lock, ShieldCheck } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:px-6">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-900 text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <p className="text-lg font-semibold text-slate-900">Aether Automation</p>
              <p className="text-xs text-slate-500">AI Automation & Integration Consulting</p>
            </div>
          </div>
          <p className="text-sm text-slate-600">
            Enterprise-focused automation consulting helping teams improve operational efficiency, integrate AI systems, and
            maintain reliable workflows.
          </p>
          <div className="flex items-center gap-3 text-slate-500">
            <Lock className="h-4 w-4" />
            <span className="text-xs">SSL Secured • SOC2-Aligned Practices</span>
          </div>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Company</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><NavLink to="/about" className="hover:text-slate-900">About</NavLink></li>
            <li><NavLink to="/services" className="hover:text-slate-900">Services</NavLink></li>
            <li><NavLink to="/process" className="hover:text-slate-900">Process</NavLink></li>
            <li><NavLink to="/case-studies" className="hover:text-slate-900">Case Studies</NavLink></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Resources</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li><NavLink to="/privacy-policy" className="hover:text-slate-900">Privacy Policy</NavLink></li>
            <li><NavLink to="/terms-of-service" className="hover:text-slate-900">Terms of Service</NavLink></li>
            <li><NavLink to="/refund-policy" className="hover:text-slate-900">Refund Policy</NavLink></li>
            <li><NavLink to="/cookie-policy" className="hover:text-slate-900">Cookie Policy</NavLink></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold text-slate-900">Contact</p>
          <ul className="mt-4 space-y-2 text-sm text-slate-600">
            <li>hello@aetherautomation.com</li>
            <li>+1 (555) 014-8821</li>
            <li>100 Federal Plaza, Suite 2200, New York, NY</li>
            <li className="flex items-center gap-2 text-slate-600">
              <Linkedin className="h-4 w-4" />
              <span>LinkedIn Company Page</span>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-slate-200">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 py-6 text-xs text-slate-500 md:flex-row md:px-6">
          <p>© 2025 Aether Automation. All rights reserved.</p>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4" />
            <span>Trusted by compliance-first organizations.</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
