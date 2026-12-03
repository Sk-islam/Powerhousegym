import React from 'react'
import { Star, ExternalLink } from 'lucide-react'
import Reveal from './Reveal.jsx'
import { gym, reviews } from '../data/gymData.js'

export default function Reviews() {
  return (
    <section className="section reviews">
      <div className="container">
        <Reveal><span className="kicker">GOOGLE REVIEWS</span></Reveal>
        <Reveal delay={0.05}><h2 className="sec-title">RATED <span className="red-text">5.0</span> BY OUR MEMBERS</h2></Reveal>
        <Reveal delay={0.1} className="rating-card">
          <div className="rating-big">{gym.rating.score}<small>/ {gym.rating.outOf}</small></div>
          <div className="rating-meta">
            <div className="stars" role="img" aria-label="5 out of 5 stars">{[...Array(5)].map((_, i) => <Star key={i} size={26} fill="#E50914" stroke="#E50914" />)}</div>
            <p>Based on {gym.rating.count} Google reviews</p>
            <a className="btn btn-ghost btn-sm" href={gym.googleListingUrl} target="_blank" rel="noopener noreferrer">VIEW ON GOOGLE <ExternalLink size={15} /></a>
          </div>
        </Reveal>
        {reviews.length > 0 && (
          <div className="review-grid">
            {reviews.map((r, i) => (
              <Reveal key={i} delay={i * 0.06} className="review-card"><blockquote>“{r.text}”</blockquote><cite>{r.author}</cite></Reveal>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
