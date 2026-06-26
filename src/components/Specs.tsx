import React from 'react'
import { motion } from 'framer-motion'

const Specs: React.FC = () => {
  return (
    <section id="specs" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-bold text-slate-900">Specifications</motion.h2>

        <div className="mt-6 grid md:grid-cols-2 gap-6 text-slate-700">
          <div className="p-6 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-lg">Core Features</h3>
            <ul className="mt-3 list-disc pl-5 space-y-2">
              <li>User-generated reviews with TrustScore</li>
              <li>Local-first ranking and discovery</li>
              <li>Filters: price, cuisine, distance, crowd</li>
              <li>Save favorites and follow reviewers</li>
            </ul>
          </div>

          <div className="p-6 bg-white rounded-xl shadow-sm">
            <h3 className="font-semibold text-lg">Business Model</h3>
            <p className="mt-2">Freemium: core discovery is free. Premium adds personalized lists, offline maps, and priority support.</p>
            <div className="mt-4">
              <strong>Platform:</strong> Web + PWA
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Specs
