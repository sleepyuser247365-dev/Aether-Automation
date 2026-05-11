import { ChevronDown } from 'lucide-react'
import { useState } from 'react'

interface AccordionItem {
  question: string
  answer: string
}

interface AccordionProps {
  items: AccordionItem[]
}

export default function Accordion({ items }: AccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <div className="space-y-3">
      {items.map((item, index) => {
        const open = openIndex === index
        return (
          <div key={item.question} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <button
              className="flex w-full items-center justify-between text-left text-sm font-semibold text-slate-900"
              onClick={() => setOpenIndex(open ? null : index)}
            >
              {item.question}
              <ChevronDown className={`h-4 w-4 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
            </button>
            {open && <p className="mt-3 text-sm text-slate-600">{item.answer}</p>}
          </div>
        )
      })}
    </div>
  )
}
