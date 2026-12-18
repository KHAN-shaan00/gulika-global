import { useEffect } from 'react'
import './Testimonials.css'

export default function Testimonials() {
  useEffect(() => {
    // load the pinpraise widget script once when this section mounts
    const existing = document.querySelector('script[src*="pinpraise-widget"]')
    if (existing) return
    const s = document.createElement('script')
    s.src = 'https://pinpraise.com/assets/widget/pinpraise-widget.min.js'
    s.async = true
    document.body.appendChild(s)
  }, [])

  return (
    <section className="testimonials">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="section-eyebrow">Client feedback</p>
          <h2 className="section-title">What clients say</h2>
          <p className="section-lead">
            <strong>Verified Google reviews.</strong> Real feedback from our clients, pulled directly from our Google Business Profile.
          </p>
        </header>
        <div className="testimonials__widget-wrapper reveal">
          <div data-pinpraise-widget="jre5db9b8vgyfapp" />
        </div>
      </div>
    </section>
  )
}