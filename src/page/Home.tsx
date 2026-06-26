import React from 'react'
import TitleBar from '../components/TitleBar'
import Hero from '../components/Hero'
import Problem from '../components/Problem'
import Specs from '../components/Specs'
import Competitors from '../components/Competitors'
import FAQ from '../components/FAQ'
import Contact from '../components/Contact'
import UserData from '../components/UserData'

const Home: React.FC = () => {
  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,#fff7ed_0%,#ffffff_50%)] text-slate-800">
      <TitleBar />
      <main className="pt-6">
        <UserData />
        <Hero />
        <Problem />
        <Specs />
        <Competitors />
        <FAQ />
        <Contact />
      </main>
    </div>
  )
}

export default Home