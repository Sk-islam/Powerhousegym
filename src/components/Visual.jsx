import React from 'react'

/* Original temporary artwork used ONLY when no real photo is supplied.
   It is abstract equipment line-art, not a photograph of the gym. */
const scenes = {
  barbell: (<g><rect x="40" y="290" width="320" height="10" rx="5"/><rect x="70" y="240" width="22" height="110" rx="4"/><rect x="100" y="256" width="16" height="78" rx="4"/><rect x="308" y="240" width="22" height="110" rx="4"/><rect x="284" y="256" width="16" height="78" rx="4"/></g>),
  plates: (<g><circle cx="200" cy="300" r="105"/><circle cx="200" cy="300" r="70" fill="none" stroke="#fff" strokeOpacity=".25" strokeWidth="6"/><circle cx="200" cy="300" r="16" fill="#080808"/></g>),
  dumbbell: (<g transform="rotate(-18 200 300)"><rect x="150" y="294" width="100" height="12" rx="6"/><rect x="104" y="250" width="30" height="100" rx="6"/><rect x="134" y="266" width="18" height="68" rx="4"/><rect x="266" y="250" width="30" height="100" rx="6"/><rect x="248" y="266" width="18" height="68" rx="4"/></g>),
  kettlebell: (<g><path d="M150 250a50 50 0 0 1 100 0" fill="none" stroke="currentColor" strokeWidth="18"/><circle cx="200" cy="320" r="80"/></g>),
  pulse: (<g fill="none" stroke="currentColor" strokeWidth="10" strokeLinecap="round" strokeLinejoin="round"><path d="M30 300h90l24-70 40 150 36-110 22 30h128"/></g>),
}

export default function Visual({ src, alt = '', variant = 'barbell', className = '', eager = false, tone = 'dark' }) {
  if (src) {
    return <img className={`visual-img ${className}`} src={src} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" />
  }
  return (
    <div className={`visual-ph ${tone} ${className}`} role="img" aria-label={alt || 'Powerhouse Gym training graphic'}>
      <svg viewBox="0 0 400 560" preserveAspectRatio="xMidYMax slice" fill="currentColor" aria-hidden="true">
        {scenes[variant] || scenes.barbell}
      </svg>
      <span className="visual-grain" />
    </div>
  )
}
