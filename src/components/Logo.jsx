import React from 'react'

export default function Logo({ small = false }) {
  return (
    <span className={`logo ${small ? 'logo-sm' : ''}`} aria-label="Powerhouse Gym">
      <svg viewBox="0 0 48 32" width={small ? 30 : 38} height={small ? 20 : 26} aria-hidden="true">
        <path fill="#E50914" d="M0 11h4v10H0zM44 11h4v10h-4zM4 7h5v18H4zM39 7h5v18h-5zM9 14h30v4H9z" />
      </svg>
      <span className="logo-text">POWERHOUSE <b>GYM</b></span>
    </span>
  )
}
