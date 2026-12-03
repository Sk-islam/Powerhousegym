import React, { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, ChevronDown } from 'lucide-react'
import Visual from './Visual.jsx'
import { hero, gym } from '../data/gymData.js'

const line = { hidden: { y: '110%' }, show: (i) => ({ y: 0, transition: { duration: 0.9, delay: 1.2 + i * 0.15, ease: [0.22, 1, 0.36, 1] } }) }

export default function Hero() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '25%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section id="home" className="hero" ref={ref}>
      <motion.div className="hero-bg" style={{ y }}>
        <div className="kenburns">
          {hero.video
            ? <video src={hero.video} autoPlay muted loop playsInline poster={hero.image || undefined} />
            : <Visual src={hero.image} variant="barbell" tone="hero" eager alt="Powerhouse Gym" />}
        </div>
      </motion.div>
      <div className="hero-overlay" />
      <div className="hero-glow" />
      <motion.div className="container hero-content" style={{ opacity: fade }}>
        <motion.div className="eyebrow" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 1.1 }}>
          <i /> {gym.locality.toUpperCase()} · ODISHA
        </motion.div>
        <h1 aria-label={hero.headline.join(' ')}>
          {hero.headline.map((t, i) => (
            <span className="mask" key={t}><motion.span custom={i} variants={line} initial="hidden" animate="show" className={i === 1 ? 'red-text' : ''}>{t}</motion.span></span>
          ))}
        </h1>
        <motion.p className="hero-text" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.7, duration: 0.8 }}>{hero.text}</motion.p>
        <motion.div className="btn-row" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1.9, duration: 0.8 }}>
          <a href="#contact" className="btn btn-red">START YOUR JOURNEY <ArrowRight size={18} /></a>
          <a href="#facilities" className="btn btn-ghost">EXPLORE THE GYM</a>
        </motion.div>
      </motion.div>
      <a href="#about" className="scroll-ind" aria-label="Scroll down"><span>SCROLL</span><i><ChevronDown size={16} /></i></a>
      <div className="hero-side" aria-hidden="true">STRENGTH · DISCIPLINE · COMMUNITY</div>
    </section>
  )
}
