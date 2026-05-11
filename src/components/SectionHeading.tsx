interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
}

export default function SectionHeading({ eyebrow, title, description, align = 'left' }: SectionHeadingProps) {
  const alignment = align === 'center' ? 'text-center items-center' : 'text-left items-start'

  return (
    <div className={`flex flex-col gap-3 ${alignment}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-500">{eyebrow}</span>
      <h2 className="text-3xl font-semibold text-slate-900 md:text-4xl">{title}</h2>
      {description && <p className="max-w-2xl text-sm text-slate-600 md:text-base">{description}</p>}
    </div>
  )
}
