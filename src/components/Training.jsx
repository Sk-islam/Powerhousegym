import React from 'react'
import Reveal from './Reveal.jsx'
import { training } from '../data/gymData.js'

export default function Training() {
  return (
    <section id="training" className="section">
      <div className="container">
        <Reveal><span className="kicker">TRAINING</span></Reveal>
        <Reveal delay={0.05}><h2 className="sec-title">TRAIN WITH <span className="red-text">PURPOSE</span></h2></Reveal>
        <ul className="train-list">
          {training.map((t, i) => (
            <Reveal as="li" key={t.title} delay={i * 0.07} className="train-item">
              <span className="train-num">0{i + 1}</span>
              <h3>{t.title}</h3>
              <p>{t.text}</p>
              <span className="train-arrow" aria-hidden="true">→</span>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  )
}
