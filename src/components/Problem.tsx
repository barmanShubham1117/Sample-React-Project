import React from 'react'
import { motion } from 'framer-motion'

const Problem: React.FC = () => {
  return (
    <section id="problem" className="py-16">
      <div className="max-w-5xl mx-auto px-6">
        <motion.h2 initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="text-2xl font-bold text-slate-900">Problem We Solve</motion.h2>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-4 text-slate-700 space-y-3">
          <p>Many great local food stalls are hard to find, and reviews are scattered across platforms.</p>
          <p>Tourists and locals miss hidden gems because signals are noisy or biased by ads.</p>
          <p>BiteUP consolidates user reviews and ranks reliable recommendations so you always find delightful bites.</p>
        </motion.div>
      </div>
    </section>
  )
}

export default Problem
