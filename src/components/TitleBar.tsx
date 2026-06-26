import React from 'react'
import { motion } from 'framer-motion'

const TitleBar: React.FC = () => {
  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="w-full sticky top-0 bg-white/70 backdrop-blur-md z-40 border-b border-transparent"
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 py-3">
        <a href="#intro" className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-amber-400 flex items-center justify-center text-xl">🍽️</div>
          <div className="font-extrabold text-xl text-slate-800">BiteUP</div>
        </a>

        <nav>
          <ul className="flex gap-6 items-center text-slate-700">
            <li><a href="#intro" className="hover:text-amber-500">Intro</a></li>
            <li><a href="#problem" className="hover:text-amber-500">Problem</a></li>
            <li><a href="#specs" className="hover:text-amber-500">Specs</a></li>
            <li><a href="#competitors" className="hover:text-amber-500">Competitors</a></li>
            <li><a href="#faq" className="hover:text-amber-500">FAQ</a></li>
            <li><a href="#contact" className="rounded-md px-3 py-1 bg-amber-400 text-white">Contact</a></li>
          </ul>
        </nav>
      </div>
    </motion.header>
  )
}

export default TitleBar