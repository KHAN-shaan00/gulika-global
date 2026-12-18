import './Hero.css'
import { Link } from 'react-router-dom'

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__bg" aria-hidden="true">
        <div className="hero__grid" />
        <div className="hero__glow" />
      </div>
      <div className="container hero__inner">
        <div className="hero__content">
          <p className="hero__eyebrow reveal">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Premium Web Development · Free Audit
          </p>
          <h1 className="hero__title reveal" data-delay="1">
            Get Your <span className="hero__title-accent">FREE</span><br />
            Business Growth Audit.
          </h1>
          <p className="hero__subtitle reveal" data-delay="2">
            We don't just tell you what's wrong — we fix it. Gulika Global builds premium websites, e-commerce stores, and custom apps.{' '}
            <strong>Claim your free audit</strong> to get 3 actionable steps, and let our team build the perfect solution for your business.
          </p>
          <div className="hero__actions reveal" data-delay="3">
            <Link to="/#contact" className="btn btn--primary btn--lg">
              Claim Your Free Audit
              <svg className="btn__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </Link>
            <Link to="/#portfolio" className="btn btn--ghost btn--lg">View Our Work</Link>
          </div>
          <ul className="hero__trust reveal" data-delay="4" role="list">
            <li className="hero__trust-item"><strong>100%</strong><span>Free Audit</span></li>
            <li className="hero__trust-item"><strong>5+</strong><span>Projects Built</span></li>
            <li className="hero__trust-item"><strong>3-5 Days</strong><span>Dev Turnaround</span></li>
          </ul>
        </div>

        <div className="hero__visual reveal" data-delay="2" aria-hidden="true">
          <div className="hero__stack" id="hero-stack">
            <div className="stack-card stack-card--browser">
              <div className="stack-card__bar">
                <span className="dot dot--red" />
                <span className="dot dot--yellow" />
                <span className="dot dot--green" />
                <span className="stack-card__url">gulikaglobal.com</span>
              </div>
              <div className="stack-card__body">
                <div className="mock-line mock-line--title" />
                <div className="mock-line mock-line--text" />
                <div className="mock-line mock-line--text short" />
                <div className="mock-btn" />
                <div className="mock-grid">
                  <div className="mock-tile" />
                  <div className="mock-tile" />
                  <div className="mock-tile" />
                </div>
              </div>
            </div>
            <div className="stack-card stack-card--metric">
              <div className="metric__label">Conversion</div>
              <div className="metric__value">+38%</div>
              <div className="metric__bars">
                <span style={{ '--h': '40%' }} />
                <span style={{ '--h': '65%' }} />
                <span style={{ '--h': '50%' }} />
                <span style={{ '--h': '80%' }} />
                <span style={{ '--h': '95%' }} />
              </div>
            </div>
            <div className="stack-card stack-card--badge">
              <span className="badge__dot" aria-hidden="true" />
              Built &amp; Launched
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}