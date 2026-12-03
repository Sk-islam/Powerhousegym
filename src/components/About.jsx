import React from 'react'
import Reveal from './Reveal.jsx'
import Visual from './Visual.jsx'
import { about } from '../data/gymData.js'

export default function About() {
  return (
    <section id="about" className="section">
      <div className="container about-grid">
        <Reveal className="about-media">
          <div className="frame"><Visual src={about.image} alt={about.imageAlt} variant="plates" /></div>
          <div className="about-badge"><b>5.0</b><span>Google rating</span></div>
        </Reveal>
        <div className="about-copy">
          <Reveal><span className="kicker">ABOUT US</span></Reveal>
          <Reveal delay={0.05}><h2>{about.heading[0]}<br /><span className="red-text">{about.heading[1]}</span></h2></Reveal>
          {about.paragraphs.map((p, i) => <Reveal key={i} delay={0.1 + i * 0.08}><p className="lead">{p}</p></Reveal>)}
          <Reveal delay={0.3}>
            <dl className="details">
              {about.details.map((d) => <div key={d.k}><dt>{d.k}</dt><dd>{d.v}</dd></div>)}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
