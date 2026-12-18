import { Link } from 'react-router-dom'
import './Services.css'
export default function Services() {
  return (
    <section className="services" id="services">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="section-eyebrow">What we build</p>
          <h2 className="section-title">Fix the gaps. Grow your business.</h2>
          <p className="section-lead">
            Our audit reveals what's holding you back. Then, we design and build the exact solutions to fix it — no templates, no DIY builders.
          </p>
        </header>
        <div className="services__grid">
          {[
            { title: 'Static Website', desc: 'A fast, focused 5-page site to get your business online quickly — perfect for startups and local shops.', benefits: ['Up to 5 pages', 'Contact form & WhatsApp', 'Basic SEO setup'], cta: 'Get a Quote', service: 'Static Website' },
            { title: 'WordPress Website', desc: 'Fully editable WordPress sites your team can update easily. Choose from Starter or Professional packages.', benefits: ['Up to 10 pages with Premium Theme', 'Elementor Pro & Custom coding', 'Easy content updates'], cta: 'Get a Quote', service: 'WordPress Development' },
            { title: 'E-commerce Store', desc: 'Sell online with a WooCommerce store built for smooth checkout, product clarity, and repeat purchases.', benefits: ['Unlimited products setup', 'Cart, checkout & payment gateway', 'Order management & WhatsApp'], cta: 'Get a Quote', service: 'E-commerce Store' },
            { title: 'Google My Business (GMB)', desc: 'Get found on Google Maps and local searches. We create, verify, and completely set up your GMB profile.', benefits: ['Profile creation & verification', 'Business hours & location setup', 'Photo & service optimization'], cta: 'Get a Quote', service: 'GMB Setup' },
            { title: 'Local SEO & GMB Optimization', desc: 'Rank higher on Google Maps. We optimize your website and GMB profile with keywords, reviews, and local citations.', benefits: ['GMB Account optimization', 'Local keyword targeting', 'Review generation strategy'], cta: 'Talk to Us', service: 'Local SEO', featured: true },
            { title: 'Custom Web App', desc: 'Bespoke software for booking, CRM, dashboards, or any workflow your business needs.', benefits: ['Custom backend & database', 'Authentication & admin dashboard', 'API integrations'], cta: 'Talk to Us', service: 'Custom Web Application' },
            { title: 'Mobile Apps', desc: 'Native-feeling Android and iOS apps with a backend and admin panel — bundled with a website.', benefits: ['Android & iOS build', 'Push notifications', 'Play Store & App Store publishing'], cta: 'Talk to Us', service: 'Mobile App' },
            { title: 'Website Maintenance', desc: 'Ongoing updates, backups, and security so your site stays fast, safe, and online.', benefits: ['Regular updates & backups', 'Security monitoring', 'Priority support'], cta: 'Get a Quote', service: 'Website Maintenance' },
          ].map((s, i) => (
            <article key={s.title} className={`service-card reveal ${s.featured ? 'service-card--featured' : ''}`} data-delay={(i % 4) + 1}>
              <div className="service-card__icon" aria-hidden="true">
                {/* you can keep the per-service SVG; simplified icon for brevity */}
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                  <path d="M4 6h16M4 12h16M4 18h10" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="service-card__title">{s.title}</h3>
              <p className="service-card__desc">{s.desc}</p>
              <ul className="service-card__benefits" role="list">
                {s.benefits.map((b) => <li key={b}>{b}</li>)}
              </ul>
              <Link
                to="/#contact"
                className="service-card__cta"
                data-service={s.service}
                onClick={() => {
                  try {
                    sessionStorage.setItem('nf_selected_service', s.service)
                    sessionStorage.removeItem('nf_selected_package')
                  } catch (_) {}
                }}
              >
                {s.cta}
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}