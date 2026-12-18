import { Link } from 'react-router-dom'
import './Pricing.css'
const PLANS = [
  {
    badge: 'Basic', name: 'Static Website', price: '₹4,999',
    features: ['Up to 5 pages', 'Responsive design', 'Contact form', 'WhatsApp integration', 'Basic SEO', 'HTML, CSS and JavaScript'],
    cta: 'Choose Static', service: 'Static Website',
  },
  {
    badge: 'Affordable', name: 'WordPress Starter', price: '₹11,999',
    features: ['Up to 5 pages', 'Free professional theme', 'Elementor Free', 'WordPress dashboard', 'Basic SEO', 'WhatsApp and contact form'],
    cta: 'Choose WP Starter', service: 'WordPress Starter',
  },
  {
    badge: 'Recommended', badgeClass: 'pricing-badge--popular', popular: true,
    name: 'WordPress Professional', price: '₹19,999',
    features: ['Up to 10 pages', 'Premium theme', 'Elementor Pro', 'Custom coding', 'Advanced SEO', 'Advanced speed optimization', 'Third-party integrations', '30-day post-launch support'],
    cta: 'Choose WP Pro', service: 'WordPress Professional',
  },
  {
    badge: 'Enterprise', name: 'Custom Web + Mobile Apps', price: '₹99,999',
    features: ['Custom web application', 'Custom backend and database', 'Admin dashboard', 'Android & iOS applications', 'API integration', 'Custom functionality', 'Testing and deployment'],
    cta: 'Request a Quote', service: 'Custom Web + Mobile Apps',
  },
]

export default function Pricing() {
  return (
    <section className="pricing section" id="pricing" aria-labelledby="pricing-title">
      <div className="container">
        <header className="section-head section-head--center">
          <p className="eyebrow">
            <span className="eyebrow-dot eyebrow-dot--orange" aria-hidden="true" />
            Our Development Packages
          </p>
          <h2 id="pricing-title">Clear packages. <span className="text-highlight">No hidden charges.</span></h2>
          <p className="section-lede">Professional website and application development solutions.</p>
        </header>

        <div className="pricing-grid">
          {PLANS.map((p) => (
            <div key={p.name} className={`pricing-card reveal ${p.popular ? 'pricing-card--popular' : ''}`}>
              <div className={`pricing-badge ${p.badgeClass || ''}`}>{p.badge}</div>
              <h3 className="pricing-name">{p.name}</h3>
              <div className="pricing-price-wrap">
                <span className={`price-original price-prefix ${p.popular ? 'text-on-dark-muted' : ''}`}>Starting from</span>
                <span className="price-current">{p.price}<span className="price-asterisk">*</span></span>
                <span
                  className="price-discount"
                  style={{ background: 'transparent', padding: 0, color: p.popular ? 'var(--text-on-dark-muted)' : 'var(--text-muted)' }}
                >One-time</span>
              </div>
              <ul className="pricing-features">
                {p.features.map((f) => (
                  <li key={f}><i className="fas fa-check" aria-hidden="true" /> {f}</li>
                ))}
              </ul>
              <div className="pricing-cta">
                <Link
                  to="/#contact"
                  className="btn btn-outline-dark btn-full price-card__cta"
                  data-service={p.service}
                  onClick={() => {
                    try { sessionStorage.setItem('nf_selected_package', p.service) } catch (_) {}
                  }}
                >
                  {p.cta} <i className="fas fa-arrow-right" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="pricing-terms reveal">
          <h4 className="terms-title">Important terms to note:</h4>
          <p className="terms-note">All prices are indicative starting prices. Final quotation depends on project scope and requirements. Taxes and third-party costs extra.</p>
          <ul className="terms-list">
            <li>Domain and hosting charges are separate unless mentioned in the package.</li>
            <li>Premium themes and plugin licenses are included only when specified.</li>
            <li>Additional pages and features are charged separately.</li>
            <li>The customer must provide website content, images and branding unless content creation is included.</li>
            <li>Custom application projects require a separate quotation.</li>
            <li>Third-party subscriptions, payment gateway fees and app store developer fees are extra.</li>
            <li>Project timelines start after receiving the required content and advance payment.</li>
            <li>Final payment and milestone terms will be mentioned in the project agreement.</li>
          </ul>
        </div>
      </div>
    </section>
  )
}