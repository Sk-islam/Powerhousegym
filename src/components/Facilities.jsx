import React from 'react'
import Reveal from './Reveal.jsx'
import Visual from './Visual.jsx'
import { facilities } from '../data/gymData.js'

export default function Facilities() {
  return (
    <section id="facilities" className="section section-alt">
      <div className="container">
        <Reveal><span className="kicker">FACILITIES</span></Reveal>
        <Reveal delay={0.05}><h2 className="sec-title">THE <span className="red-text">FLOOR</span></h2></Reveal>
        <div className="fac-grid">
          {facilities.map((f, i) => (
            <Reveal key={f.title} delay={i * 0.06} className={`fac-card fac-${i}`}>
              <article tabIndex={0}>
                <Visual src={f.image} variant={f.variant} alt={f.title} />
                <div className="fac-shade" />
                <span className="fac-tag">{f.tag}</span>
                <h3>{f.title}</h3>
                <i className="fac-line" />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
