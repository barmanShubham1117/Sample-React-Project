import React from 'react'
import { motion } from 'framer-motion'

const Hero: React.FC = () => {
  return (
    <section id="intro" className="py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 leading-tight">
            BiteUP — Discover the best local bites, powered by real reviews
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            A freemium recommendation platform that surfaces hidden food stalls and cozy cafes using community reviews. Eat like a local. Fast.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <a href="#contact" className="px-6 py-3 rounded-full bg-amber-400 text-white font-semibold shadow-md">Get Started</a>
            <a href="#competitors" className="px-6 py-3 rounded-full border border-amber-400 text-amber-500">See how we compare</a>
          </div>

          <div className="mt-12 flex items-center justify-center gap-6">
            <div className="food-chip animate-bounce-1">🍜</div>
            <div className="food-chip animate-bounce-2">🧋</div>
            <div className="food-chip animate-bounce-3">🧁</div>
            <div className="food-chip animate-bounce-1">☕</div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero
