import { useEffect, useState } from 'react'
import './Portfolio.css'
const FILTERS = [
  { key: 'all', label: 'All' },
  { key: 'business', label: 'Business' },
  { key: 'wordpress', label: 'WordPress' },
  { key: 'ecommerce', label: 'E-commerce' },
  { key: 'webapp', label: 'Web Apps' },
  { key: 'mobile', label: 'Mobile Apps' },
]

function Slider({ images, variant = '', count = 4 }) {
  return (
    <div className={`project-slider ${variant}`}>
      {images.map((img, i) => (
        <img key={i} className="project-thumb__img slide" src={img.src} alt={img.alt} loading="lazy" />
      ))}
    </div>
  )
}

export default function Portfolio() {
  const [filter, setFilter] = useState('all')

  const cards = [
    // ---- 1. Al-Rizq (LIVE) ----
    {
      id: 'alrizq', category: 'business', live: true,
      media: (
        <a className="project-card__live-link" href="https://al-rizq.netlify.app/" target="_blank" rel="noopener noreferrer"
           aria-label="Visit the live Al-Rizq Restaurant website (opens in a new tab)">
          <div className="project-thumb project-thumb--screenshot">
            <img className="project-thumb__img" src="./Public/Photos/p1ss1.jpeg" alt="Al-Rizq Restaurant homepage" width="1280" height="800" loading="lazy" />
          </div>
          <span className="project-card__overlay project-card__overlay--live">
            View live site
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      ),
      badge: 'Live', badgeClass: '',
      cat: 'Business Website', title: 'Al-Rizq Restaurant',
      desc: 'Single-page restaurant site for a Mughlai & North Indian kitchen in Kalkaji, New Delhi — charcoal-grill menu showcase, Google review highlights, and a build-your-order cart that sends the order straight to the kitchen on WhatsApp.',
      tags: ['Basic Plan', 'Mobile-first', 'WhatsApp ordering', 'Delivery included'],
      freeHosting: true,
      price: { old: '₹5,000', offer: '₹3,500' },
      link: { href: 'https://al-rizq.netlify.app/', label: 'Visit live site' },
    },
    // ---- 2. Pharmacy (LIVE, slider) ----
    {
      id: 'pharmacy', category: 'webapp', live: true, delay: 1,
      media: (
        <Slider images={[
          { src: './Public/Photos/p2ss1.jpeg', alt: 'Pharmacy Dashboard Overview' },
          { src: './Public/Photos/p2ss2.jpeg', alt: 'Inventory Management' },
          { src: './Public/Photos/p2ss3.jpeg', alt: 'Billing and Invoices' },
          { src: './Public/Photos/p2ss4.jpeg', alt: 'Sales Reports' },
        ]} />
      ),
      badge: 'Live Software', badgeClass: '',
      cat: 'Custom Web App', title: 'Pharmacy Management System',
      desc: 'A comprehensive internal software built for a medical store. It includes real-time inventory tracking, expiry date alerts, automated billing, and detailed sales reporting dashboards.',
      tags: ['Enterprise Plan', 'Role-based Auth', 'Database Integration', 'Admin Dashboard'],
      link: { static: 'Private Client Project (NDA)' },
    },
    // ---- 3. ST Barbershop (LIVE) ----
    {
      id: 'barber', category: 'business', live: true, delay: 2,
      media: (
        <a className="project-card__live-link" href="https://stbarbershops.netlify.app/" target="_blank" rel="noopener noreferrer"
           aria-label="Visit the live ST Barbershop website (opens in a new tab)">
          <div className="project-thumb project-thumb--screenshot">
            <img className="project-thumb__img" src="./Public/Photos/p3ss1.png" alt="ST Barbershop homepage" width="1280" height="800" loading="lazy" />
          </div>
          <span className="project-card__overlay project-card__overlay--live">
            View live site
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
        </a>
      ),
      badge: 'Live', badgeClass: '',
      cat: 'Business Website', title: 'ST Barbershop',
      desc: 'Appointment booking site for a premium barbershop in Bengaluru — service menu, live slot availability, and a six-step booking flow that reserves the slot for 10 minutes and confirms over WhatsApp. Customers walk in exactly on time, no waiting.',
      tags: ['Real-time slots', 'Zero wait time', 'WhatsApp confirmation', '6-step booking'],
      freeHosting: true,
      price: { old: '₹5,000', offer: '₹3,500' },
      link: { href: 'https://stbarbershops.netlify.app/', label: 'Visit live site' },
    },
    // ---- 4. Salon (coming soon, slider) ----
    {
      id: 'salon', category: 'webapp', comingSoon: true, delay: 3,
      media: (
        <Slider variant="project-slider--soon" images={[
          { src: './Public/Photos/s4ss1.png', alt: 'Salon booking app customer view' },
          { src: './Public/Photos/s4ss2.png', alt: 'Salon admin dashboard' },
          { src: './Public/Photos/s4ss3.png', alt: 'Salon sales and earnings dashboard' },
        ]} />
      ),
      overlay: 'Preview only', overlayClass: 'project-card__overlay--soon',
      badge: 'Coming soon', badgeClass: 'project-card__badge--soon',
      cat: 'Web Application', title: 'Salon & Beauty Parlour Manager',
      desc: "Multi-barber salon platform with a customer-facing booking flow and an admin panel. Customers pick their favourite barber and a free slot; admins add barbers and services, set each barber's availability, and track sales, per-barber earnings and total revenue.",
      tags: ['Admin panel', 'Barber availability', 'Sales & earnings', 'Favourite barber'],
      link: { static: 'Launching soon — no live link yet' },
    },
    // ---- 5-9. Demos ----
    { id: 'demo-blog', category: 'wordpress', delay: 4, demo: true, thumbClass: 'project-thumb--wordpress', cat: 'WordPress', title: 'Demo · Editorial Blog', desc: 'Custom WordPress theme with category browsing, author pages and clean reading typography.' },
    { id: 'demo-store', category: 'ecommerce', delay: 5, demo: true, thumbClass: 'project-thumb--ecommerce', cat: 'E-commerce', title: 'Demo · Fashion Store', desc: 'WooCommerce concept store with category filters, quick add-to-cart and a mobile-first checkout.' },
    { id: 'demo-dash', category: 'webapp', delay: 6, demo: true, thumbClass: 'project-thumb--webapp', cat: 'Web Application', title: 'Demo · Admin Dashboard', desc: 'Sample authenticated dashboard concept with data tables, filters and role-based access.' },
    { id: 'demo-mobile', category: 'mobile', delay: 7, demo: true, thumbClass: 'project-thumb--mobile', cat: 'Mobile App', title: 'Demo · Booking App UI', desc: 'Mobile booking flow concept with login, calendar, confirmation and push-notification states.' },
   
  ]

  return (
    <section className="portfolio" id="portfolio">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="section-eyebrow">Our work</p>
          <h2 className="section-title">Projects we've designed &amp; built</h2>
          <p className="section-lead">
            A selection of builds across business sites, e-commerce, web apps and mobile.
            <span className="portfolio__demo-note">
              <strong>Note:</strong> samples marked <em>Demo</em> are demonstration projects used to illustrate our work style — they are not real client engagements. Projects marked <em>Live</em> are real, deployed builds. <em>Coming soon</em> marks apps in final development, launching shortly.
            </span>
          </p>
        </header>

        <div className="portfolio__filters reveal" role="tablist" aria-label="Portfolio categories">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              className={`filter-btn ${filter === f.key ? 'is-active' : ''}`}
              data-filter={f.key}
              role="tab"
              aria-selected={filter === f.key}
              onClick={() => setFilter(f.key)}
            >
              {f.label}
            </button>
          ))}
        </div>

        <div className="portfolio__grid" id="portfolio-grid">
          {cards.map((c) => {
            const visible = filter === 'all' || c.category === filter
            return (
              <article
                key={c.id}
                className={`project-card reveal ${visible ? '' : 'is-hidden'}`}
                data-category={c.category}
                data-delay={c.delay}
              >
                <div className="project-card__media">
                  {c.media || (
                    <div className={`project-thumb ${c.thumbClass}`} aria-hidden="true">
                      <div className="thumb-bar">
                        <span className="thumb-dot" /><span className="thumb-dot" /><span className="thumb-dot" />
                        <span className="thumb-url">demo.build</span>
                      </div>
                      <div className="thumb-body">
                        <div className="thumb-line" /><div className="thumb-line short" />
                      </div>
                    </div>
                  )}
                  {c.overlay && (
                    <span className={`project-card__overlay ${c.overlayClass || ''}`}>{c.overlay}</span>
                  )}
                  {c.badge && (
                    <span className={`project-card__badge ${c.badgeClass || ''}`}>{c.badge}</span>
                  )}
                </div>

                <div className="project-card__body">
                  <span className="project-card__cat">{c.cat}</span>
                  <h3 className="project-card__title">{c.title}</h3>
                  <p className="project-card__desc">{c.desc}</p>

                  {c.tags && (
                    <ul className="project-card__tags" aria-label="Project highlights">
                      {c.tags.map((t) => <li key={t}>{t}</li>)}
                      {c.freeHosting && <li className="tag-highlight">Free hosting</li>}
                    </ul>
                  )}

                  {c.price && (
                    <p className="project-card__offer">
                      <span className="project-card__offer-old">Current price {c.price.old}</span>
                      <span className="project-card__offer-new">Offer price {c.price.offer}</span>
                    </p>
                  )}

                  {c.link?.href ? (
                    <a className="project-card__link project-card__link--live" href={c.link.href} target="_blank" rel="noopener noreferrer">
                      {c.link.label}
                      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ) : (
                    <span className="project-card__link" aria-disabled="true">
                      {c.link?.static || (c.demo ? 'Demo — no live link' : '')}
                    </span>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        <div className="portfolio__cta reveal">
          <p>Want to be our next case study?</p>
          <a href="#contact" className="btn btn--primary btn--lg">
            Get Your Free Audit
            <svg className="btn__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
      </div>
    </section>
  )
}