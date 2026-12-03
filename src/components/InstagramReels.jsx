import React, { useCallback, useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Play, X, ExternalLink } from 'lucide-react'
import Instagram from './InstagramIcon.jsx'
import Reveal from './Reveal.jsx'
import Visual from './Visual.jsx'
import { reels } from '../data/reelsData.js'
import { gym } from '../data/gymData.js'

const SPEED = 0.45          // px per frame
const RESUME_AFTER = 3500   // ms idle before autoplay resumes

export default function InstagramReels() {
  const track = useRef(null)
  const pos = useRef(0)
  const paused = useRef(false)
  const timer = useRef(null)
  const drag = useRef({ on: false, x: 0, left: 0, moved: false })
  const visible = useRef(false)
  const [active, setActive] = useState(null)

  const pause = useCallback(() => {
    paused.current = true
    clearTimeout(timer.current)
    timer.current = setTimeout(() => { if (!drag.current.on) { pos.current = track.current.scrollLeft; paused.current = false } }, RESUME_AFTER)
  }, [])

  // Smooth auto-scroll (rAF, only while on screen, respects reduced motion)
  useEffect(() => {
    const el = track.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(([e]) => { visible.current = e.isIntersecting }, { threshold: 0.2 })
    io.observe(el)
    let raf, dir = 1
    const tick = () => {
      if (!paused.current && visible.current && !reduce && !active) {
        const max = el.scrollWidth - el.clientWidth
        pos.current += SPEED * dir
        if (pos.current >= max) { pos.current = max; dir = -1 }
        if (pos.current <= 0) { pos.current = 0; dir = 1 }
        el.scrollLeft = pos.current
      }
      raf = requestAnimationFrame(tick)
    }
    pos.current = el.scrollLeft
    raf = requestAnimationFrame(tick)
    return () => { cancelAnimationFrame(raf); io.disconnect(); clearTimeout(timer.current) }
  }, [active])

  const arrow = (d) => {
    const el = track.current
    pause()
    const step = el.querySelector('.reel')?.offsetWidth + 20 || 300
    el.scrollBy({ left: d * step * 1.5, behavior: 'smooth' })
    setTimeout(() => { pos.current = el.scrollLeft }, 600)
  }

  // Mouse drag (touch uses native swipe scrolling)
  const down = (e) => {
    if (e.pointerType !== 'mouse') { pause(); return }
    drag.current = { on: true, x: e.clientX, left: track.current.scrollLeft, moved: false }
    paused.current = true
    clearTimeout(timer.current)
  }
  const move = (e) => {
    const d = drag.current
    if (!d.on) return
    const dx = e.clientX - d.x
    if (Math.abs(dx) > 5 && !d.moved) { d.moved = true; track.current.classList.add('dragging') }
    track.current.scrollLeft = d.left - dx
  }
  const up = () => {
    if (!drag.current.on) return
    drag.current.on = false
    track.current.classList.remove('dragging')
    pause()
    pos.current = track.current.scrollLeft
  }
  const open = (r) => { if (!drag.current.moved) setActive(r) }

  return (
    <>
    <section id="reels" className="section reels">
      <div className="container">
        <div className="reels-head">
          <div>
            <Reveal><span className="kicker"><Instagram size={14} /> INSTAGRAM {gym.instagramHandle.toUpperCase()}</span></Reveal>
            <Reveal delay={0.05}><h2 className="sec-title">INSIDE THE <span className="red-text">POWERHOUSE</span></h2></Reveal>
            <Reveal delay={0.1}><p className="reels-sub">REAL PEOPLE. REAL TRAINING. REAL PROGRESS.</p></Reveal>
          </div>
          <div className="reel-arrows">
            <button onClick={() => arrow(-1)} aria-label="Previous reels"><ChevronLeft size={22} /></button>
            <button onClick={() => arrow(1)} aria-label="Next reels"><ChevronRight size={22} /></button>
          </div>
        </div>
      </div>

      <div className="reel-track" ref={track} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerLeave={up} onPointerCancel={up}
        onWheel={pause} onFocus={pause} onMouseEnter={() => { paused.current = true }} onMouseLeave={() => { if (!drag.current.on) pause() }} role="list" aria-label="Instagram reels">
        <span className="reel-pad" aria-hidden="true" />
        {reels.map((r) => (
          <button key={r.id} className="reel" role="listitem" onClick={() => open(r)} aria-label={`Open ${r.title}`} draggable={false}>
            <div className="reel-media">
              {r.video
                ? <video src={r.video} poster={r.poster || undefined} muted loop playsInline preload="none"
                    onMouseEnter={(e) => e.currentTarget.play().catch(() => {})} onMouseLeave={(e) => { e.currentTarget.pause() }} />
                : <Visual src={r.poster} variant={r.variant} alt="" />}
              <div className="reel-shade" />
              <span className="reel-ig"><Instagram size={16} /></span>
              <span className="reel-play"><Play size={22} fill="#fff" /></span>
              <div className="reel-foot"><b>{r.title}</b><span>{gym.instagramHandle}</span></div>
            </div>
          </button>
        ))}
        <a className="reel reel-more" href={gym.instagram} target="_blank" rel="noopener noreferrer">
          <div className="reel-media"><Instagram size={40} /><b>MORE ON<br />INSTAGRAM</b><span>{gym.instagramHandle}</span></div>
        </a>
        <span className="reel-pad" aria-hidden="true" />
      </div>
    </section>
    <AnimatePresence>
      {active && <ReelModal reel={active} onClose={() => setActive(null)} />}
    </AnimatePresence>
    </>
  )
}

function ReelModal({ reel, onClose }) {
  const closeRef = useRef(null)
  useEffect(() => {
    const prev = document.activeElement
    const esc = (e) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', esc)
    document.body.style.overflow = 'hidden'
    closeRef.current?.focus()
    return () => { window.removeEventListener('keydown', esc); document.body.style.overflow = ''; prev?.focus?.() }
  }, [onClose])

  return (
    <motion.div className="modal" role="dialog" aria-modal="true" aria-label={reel.title} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div className="modal-card" initial={{ scale: 0.9, y: 30 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.95, y: 20 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }} onClick={(e) => e.stopPropagation()}>
        <button ref={closeRef} className="modal-x" onClick={onClose} aria-label="Close"><X size={20} /></button>
        <div className="modal-media">
          {reel.video
            ? <video src={reel.video} poster={reel.poster || undefined} controls autoPlay playsInline loop />
            : <><Visual src={reel.poster} variant={reel.variant} alt="" /><div className="modal-ph"><Instagram size={34} /><p>Watch this reel on Instagram</p></div></>}
        </div>
        <a className="btn btn-red btn-block" href={reel.instagramUrl} target="_blank" rel="noopener noreferrer"><Instagram size={17} /> WATCH ON INSTAGRAM <ExternalLink size={15} /></a>
      </motion.div>
    </motion.div>
  )
}
