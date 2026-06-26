import React from 'react'
import { motion } from 'framer-motion'

const Competitors: React.FC = () => {
  const list = [
    { name: 'BigReview', notes: 'Broad but noisy; ad-centric' },
    { name: 'LocalBites', notes: 'Nice local focus but small userbase' },
    { name: 'MapEats', notes: 'Excellent maps but weak reviews' },
  ]

  return (
    <section id="competitors" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-2xl font-bold text-slate-900">Competitor Analysis</motion.h2>

        <div className="mt-6 grid md:grid-cols-3 gap-4">
          {list.map((c) => (
            <motion.div key={c.name} whileHover={{ scale: 1.02 }} className="p-5 bg-white rounded-xl shadow-sm">
              <div className="font-semibold text-lg">{c.name}</div>
              <div className="mt-2 text-slate-600">{c.notes}</div>
              <div className="mt-4 text-amber-500 font-medium">BiteUP advantage: community TrustScore & local curation</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Competitors
