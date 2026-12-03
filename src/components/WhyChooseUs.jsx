import React from 'react'
import { Dumbbell, Users, Flame, Route } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { why } from '../data/gymData.js'

const icons = { Dumbbell, Users, Flame, Route }

export default function WhyChooseUs() {
  return (
    <section className="section section-alt why">
      <div className="container">
        <Reveal><span className="kicker">WHY POWERHOUSE</span></Reveal>
        <Reveal delay={0.05}><h2 className="sec-title">WHY <span className="red-text">CHOOSE US</span></h2></Reveal>
        <div className="why-grid">
          {why.map((w, i) => {
            const Icon = icons[w.icon]
            return (
              <Reveal key={w.title} delay={i * 0.08} className="why-card">
                <div><span className="why-icon"><Icon size={26} /></span><h3>{w.title}</h3><p>{w.text}</p><b className="why-n">0{i + 1}</b></div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
