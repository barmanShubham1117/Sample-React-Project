import React, { useState } from 'react'
import { motion } from 'framer-motion'

const faqs = [
  { q: 'How does BiteUP rank spots?', a: 'We combine review sentiment, recency, and a TrustScore that rewards consistent reviewers.' },
  { q: 'Is it free?', a: 'Yes — discovery is free. Premium adds personalization and offline maps.' },
  { q: 'Can I trust reviews?', a: 'We use signals to surface reliable reviews and mark newly created accounts for moderation.' },
]

const FAQ: React.FC = () => {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <h2 className="text-2xl font-bold text-slate-900">FAQ</h2>

        <div className="mt-6 space-y-3">
          {faqs.map((f, i) => (
            <motion.div key={f.q} initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
              <button onClick={() => setOpen(open === i ? null : i)} className="w-full text-left p-4 bg-white rounded-lg shadow-sm">
                <div className="flex justify-between items-center">
                  <div className="font-medium">{f.q}</div>
                  <div className="text-amber-400">{open === i ? '−' : '+'}</div>
                </div>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} transition={{ duration: 0.25 }} className="mt-2 text-slate-600">
                    {f.a}
                  </motion.div>
                )}
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default FAQ
