import React from 'react'
import { Phone, MessageCircle, Navigation, MapPin } from 'lucide-react'
import Instagram from './InstagramIcon.jsx'
import Reveal from './Reveal.jsx'
import { gym } from '../data/gymData.js'

const q = encodeURIComponent(gym.mapsQuery)
const wa = `https://wa.me/${gym.whatsappNumber}?text=${encodeURIComponent(gym.whatsappMessage)}`

export default function Contact() {
  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <div>
          <Reveal><span className="kicker">CONTACT</span></Reveal>
          <Reveal delay={0.05}><h2 className="sec-title">FIND THE <span className="red-text">POWERHOUSE</span></h2></Reveal>
          <Reveal delay={0.1}>
            <ul className="contact-list">
              <li><MapPin size={20} /><div><b>{gym.name}</b><span>{gym.address}</span></div></li>
              <li><Phone size={20} /><div><b>Call us</b><a href={`tel:+91${gym.phone}`}>{gym.phoneDisplay}</a></div></li>
              <li><Instagram size={20} /><div><b>Instagram</b><a href={gym.instagram} target="_blank" rel="noopener noreferrer">{gym.instagramHandle}</a></div></li>
            </ul>
          </Reveal>
          <Reveal delay={0.15} className="contact-btns">
            <a className="btn btn-red" href={`tel:+91${gym.phone}`}><Phone size={17} /> CALL NOW</a>
            <a className="btn btn-wa" href={wa} target="_blank" rel="noopener noreferrer"><MessageCircle size={17} /> WHATSAPP</a>
            <a className="btn btn-ghost" href={gym.instagram} target="_blank" rel="noopener noreferrer"><Instagram size={17} /> INSTAGRAM</a>
            <a className="btn btn-ghost" href={`https://www.google.com/maps/dir/?api=1&destination=${q}`} target="_blank" rel="noopener noreferrer"><Navigation size={17} /> DIRECTIONS</a>
          </Reveal>
        </div>
        <Reveal delay={0.1} className="map-wrap">
          <iframe title="Powerhouse Gym location map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`} />
        </Reveal>
      </div>
    </section>
  )
}
