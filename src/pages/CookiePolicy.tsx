import SectionHeading from '../components/SectionHeading'

export default function CookiePolicy() {
  return (
    <div className="mx-auto max-w-4xl space-y-8 px-4 py-12 text-sm text-slate-600 md:px-6">
      <SectionHeading
        eyebrow="Legal"
        title="Cookie Policy"
        description="How we use cookies for basic website functionality and analytics."
      />
      <div className="space-y-4">
        <p>We use essential cookies to maintain website performance and security.</p>
        <p>Analytics cookies help us understand website usage patterns to improve content relevance.</p>
        <p>You can disable cookies in your browser settings, though some features may be limited.</p>
      </div>
    </div>
  )
}
