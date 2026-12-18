import './WeddingPromo.css'
export default function WeddingPromo() {
  return (
    <section className="wedding-promo" id="wedding-invitation">
      <div className="container">
        <div className="wedding-card reveal">
          <div className="wedding-content">
            <div className="wedding-badge">Limited-Time Introductory Offer</div>
            <h2 className="wedding-title">Digital Wedding Invitation Website</h2>
            <p className="wedding-subtitle">
              Create a beautiful, personalized digital wedding invitation and share your special day with friends and family.
            </p>
            <div className="wedding-pricing">
              <span className="price-old">₹999</span>
              <span className="price-new">₹499</span>
              <span className="price-off">50% OFF</span>
            </div>
            <div className="wedding-features">
              <ul>
                <li>✓ Personalized bride &amp; groom names</li>
                <li>✓ Countdown timer &amp; event details</li>
                <li>✓ Photo gallery &amp; background music</li>
                <li>✓ Google Maps venue location</li>
                <li>✓ WhatsApp sharing &amp; mobile-friendly</li>
              </ul>
            </div>
            <div className="wedding-actions">
              <a href="https://wedding-invitation-by-gulika.netlify.app/" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">
                View Live Demo
                <svg className="btn__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M5 11L11 5M11 5H6M11 5v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="https://wa.me/919997230939?text=Hi%2C%20I%20want%20to%20order%20the%20Digital%20Wedding%20Invitation%20Website%20(%E2%82%B9499%20Offer).%0A%0APlease%20help%20me%20customize%20it%20with%20my%20details."
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn--ghost btn--lg"
              >
                Order Now – ₹499
              </a>
            </div>
            <p className="wedding-notice">
              <strong>Note:</strong> This is a demo wedding invitation website. Your final invitation will be personalized according to your requirements. You can customize the names, wedding details, dates, venue, colours, theme, design and other content to match your preferences.
            </p>
          </div>
          <div className="wedding-visual" aria-hidden="true">
            <div className="wedding-mockup">
              <div className="mockup-screen">
                <span className="mockup-text">You're Invited</span>
                <span className="mockup-names">Rahul &amp; Priya</span>
                <div className="mockup-heart">❤</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}