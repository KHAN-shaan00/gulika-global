// src/pages/Founders.jsx
import '../styles/founders.css'
import { useScrollReveal } from '../hooks/useScrollReveal'

export default function Founders() {
  useScrollReveal()
  return (
    <>
      <section className="founders-hero">
        <div className="hero__bg" aria-hidden="true">
          <div className="hero__grid" />
          <div className="hero__glow" />
        </div>
        <div className="container" style={{ position: 'relative', zIndex: 1 }}>
          <p className="hero__eyebrow">
            <span className="hero__eyebrow-dot" aria-hidden="true" />
            Meet the Team
          </p>
          <h5 className="hero__title" style={{ marginBottom: '1rem' }}>
            The minds <br />
            <span className="hero__title-accent">behind the build.</span>
          </h5>
          <p className="hero__subtitle">
            We are a team of engineers and problem solvers dedicated to turning complex business requirements into reliable, useful software.
          </p>

          <div className="founders-grid">
            <article className="founder-card reveal">
              <img src="/Photos/Anshuman_Image.jpg" alt="Anshuman Bajpai" className="founder-card__img" />
              <div className="founder-card__content">
                <h2 className="founder-card__name">Anshuman Bajpai</h2>
                <span className="founder-card__role">Founder &amp; CEO</span>
                <p className="founder-card__bio">
                  An M.C.A graduate with a deep focus on product engineering and scalable architecture. Anshuman leads the technical vision, ensuring that every project is built on a solid, reliable foundation.
                </p>
                <div className="founder-tags">
                  <span className="founder-tag">M.C.A Graduate</span>
                  <span className="founder-tag">Product Strategy</span>
                </div>
              </div>
            </article>

            <article className="founder-card reveal" data-delay="1">
              <img
                src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=1000&auto=format&fit=crop"
                alt="Moh Salauddeen"
                className="founder-card__img"
              />
              <div className="founder-card__content">
                <h2 className="founder-card__name">Moh Salauddeen</h2>
                <span className="founder-card__role">Co-Founder &amp; CTO</span>
                <p className="founder-card__bio">
                  Also an M.C.A graduate, Salauddeen specializes in full-stack development, business automation, and deployment. He bridges the gap between design and engineering, ensuring seamless delivery.
                </p>
                <div className="founder-tags">
                  <span className="founder-tag">M.C.A Graduate</span>
                  <span className="founder-tag">Full-Stack Dev</span>
                </div>
              </div>
            </article>
          </div>
        </div>
      </section>

      <section className="container founders-cta">
        <h2 className="section-title">Ready to build something great?</h2>
        <p className="section-lead">Discuss a website, business system, or automation requirement with our founding team.</p>
        <a href="/#contact" className="btn btn--primary btn--lg">
          Talk to us
          <svg className="btn__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </a>
      </section>
    </>
  )
}