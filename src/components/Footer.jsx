import React from 'react'
import Instagram from './InstagramIcon.jsx'
import Logo from './Logo.jsx'
import { gym, nav } from '../data/gymData.js'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div><Logo /><p className="foot-note">Built different. Train different.</p></div>
        <nav aria-label="Footer">{nav.map((n) => <a key={n.href} href={n.href}>{n.label}</a>)}</nav>
        <div className="foot-contact">
          <span>{gym.address}</span>
          <a href={`tel:+91${gym.phone}`}>{gym.phoneDisplay}</a>
          <a href={gym.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram"><Instagram size={18} /> {gym.instagramHandle}</a>
        </div>
      </div>
      <div className="container foot-bottom">© {new Date().getFullYear()} {gym.name}. All rights reserved.</div>
    </footer>
  )
}
