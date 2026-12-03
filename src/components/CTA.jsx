import React from 'react'
import Reveal from './Reveal.jsx'

export default function CTA() {
  return (
    <section className="cta">
      <div className="cta-stripes" aria-hidden="true" />
      <div className="container cta-inner">
        <Reveal><h2>YOUR STRONGEST<br />VERSION STARTS HERE.</h2></Reveal>
        <Reveal delay={0.1}><p>Take the first step towards your fitness journey.</p></Reveal>
        <Reveal delay={0.2} className="btn-row center">
          <a href="#contact" className="btn btn-black">JOIN THE POWERHOUSE</a>
          <a href="#contact" className="btn btn-outline-w">CONTACT US</a>
        </Reveal>
      </div>
    </section>
  )
}
