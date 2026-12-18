import { useEffect, useState } from 'react'
import './Contact.css'

export default function Contact() {
  const [showSuccess, setShowSuccess] = useState(false)
  const [successName, setSuccessName] = useState('there')
  const [packageValue, setPackageValue] = useState('')
  const [serviceValue, setServiceValue] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitError, setSubmitError] = useState('')

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    business_type: '',
    budget: '',
    message: '',
    details: '',
    consent: false,
  })

  const [errors, setErrors] = useState({})

  useEffect(() => {
    try {
      setPackageValue(sessionStorage.getItem('nf_selected_package') || '')
      setServiceValue(sessionStorage.getItem('nf_selected_service') || '')
    } catch (_) {}
  }, [])

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target
    setForm((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
    // clear that field's error as user types
    setErrors((prev) => ({ ...prev, [name]: '' }))
    setSubmitError('')
  }

  const validate = () => {
    const err = {}
    if (!form.name.trim()) err.name = 'Please enter your full name'
    if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) err.email = 'Enter a valid email address'
    if (!/^\d{10}$/.test(form.phone.trim())) err.phone = 'Enter a 10-digit phone number'
    if (!form.budget) err.budget = 'Please select your budget'
    if (!form.message) err.message = 'Please select your main challenge'
    if (!form.consent) err.consent = 'Please agree to be contacted'
    return err
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitError('')

    const err = validate()
    setErrors(err)
    if (Object.keys(err).length > 0) return

    setIsSubmitting(true)

    // Build payload for Formspree
    const payload = {
      name: form.name,
      email: form.email,
      phone: form.phone,
      website: form.website,
      business_type: form.business_type,
      budget: form.budget,
      message: form.message,
      details: form.details,
      consent: form.consent ? 'Yes' : 'No',
      selected_package: packageValue,
      selected_service: serviceValue,
    }

    try {
      // 👇 Replace YOUR_FORMSPREE_ID with your actual Formspree form ID
      const res = await fetch('https://formspree.io/f/meagwvry', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) throw new Error('Formspree failed')

      // Success
      setSuccessName(form.name || 'there')
      setShowSuccess(true)
      setForm({
        name: '',
        email: '',
        phone: '',
        website: '',
        business_type: '',
        budget: '',
        message: '',
        details: '',
        consent: false,
      })
    } catch (error) {
      // Fallback: open WhatsApp with pre-filled message
      const waText = encodeURIComponent(
        `Hi! New project enquiry from your website.\n\n` +
          `Name: ${form.name}\n` +
          `Email: ${form.email}\n` +
          `Phone: ${form.phone}\n` +
          `Business Type: ${form.business_type || '-'}\n` +
          `Budget: ${form.budget}\n` +
          `Challenge: ${form.message}\n` +
          `Details: ${form.details || '-'}\n` +
          `Package: ${packageValue || '-'}\n` +
          `Service: ${serviceValue || '-'}`
      )
      const waUrl = `https://wa.me/919997230939?text=${waText}`
      window.open(waUrl, '_blank', 'noopener,noreferrer')
      setSubmitError(
        'Form service is unavailable right now. We opened WhatsApp so you can send your details directly.'
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="contact" id="contact">
      <div className="container contact__inner">
        <div className="contact__copy">
          <p className="section-eyebrow reveal">Free Business Growth Audit</p>
          <h2 className="section-title reveal" data-delay="1">
            Find out exactly how to get more customers online.
          </h2>
          <p className="section-lead reveal" data-delay="2">
            Stop guessing why your website isn't bringing in business. We will
            analyze your online presence and send you a personalized report.
          </p>

          <div className="audit-deliverables reveal" data-delay="3">
            <h3 className="audit-title">What you will receive (100% Free):</h3>
            <ul className="audit-list">
              {[
                ['Website Performance Review:', 'Speed, mobile responsiveness, and conversion flaws.'],
                ['Google Business Profile Audit:', 'Fix gaps in your GMB listing to get found on Maps.'],
                ['Local SEO Improvement Suggestions:', 'Keywords you are missing out on.'],
                ['Competitor Visibility Analysis:', 'See what your top competitors are doing right.'],
                ['3 Actionable Recommendations:', 'The exact steps you need to take to grow.'],
              ].map(([t, d]) => (
                <li key={t}>
                  <span className="audit-icon">✓</span>
                  <div>
                    <strong>{t}</strong> {d}
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <ul className="contact__meta reveal" data-delay="3" role="list">
            <li>
              <span className="contact__meta-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path d="M4 4h16v16H4z" stroke="currentColor" strokeWidth="1.6" />
                  <path
                    d="M4 6l8 6 8-6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <strong>Email</strong>
                <a href="mailto:hello@gulikaglobal.com">hello@gulikaglobal.com</a>
              </div>
            </li>
            <li>
              <span className="contact__meta-icon" aria-hidden="true">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M5 4h4l2 5-3 2a12 12 0 005 5l2-3 5 2v4a2 2 0 01-2 2A17 17 0 013 6a2 2 0 012-2z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <strong>Phone (Jhansi)</strong>
                <a href="tel:+918953240719">+91 89532 40719</a>
              </div>
            </li>
          </ul>
        </div>
        

        <form className="contact-form" id="contact-form" onSubmit={handleSubmit} noValidate>
          <input type="hidden" name="selected_package" value={packageValue} readOnly />
          {serviceValue && <input type="hidden" name="selected_service" value={serviceValue} readOnly />}

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="name">
                Full Name <span aria-hidden="true">*</span>
              </label>
              <input
                type="text"
                id="name"
                name="name"
                autoComplete="name"
                required
                placeholder="e.g. Rahul Sharma"
                value={form.name}
                onChange={handleChange}
                aria-invalid={!!errors.name}
                aria-describedby="err-name"
              />
              <span className="form-error" id="err-name" role="alert">
                {errors.name}
              </span>
            </div>
            <div className="form-field">
              <label htmlFor="email">
                Email Address <span aria-hidden="true">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                autoComplete="email"
                required
                placeholder="e.g. rahul@gmail.com"
                value={form.email}
                onChange={handleChange}
                aria-invalid={!!errors.email}
                aria-describedby="err-email"
              />
              <span className="form-error" id="err-email" role="alert">
                {errors.email}
              </span>
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="phone">
                Phone Number <span aria-hidden="true">*</span>
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                autoComplete="tel"
                required
                inputMode="numeric"
                placeholder="e.g. 9876543210"
                maxLength={10}
                minLength={10}
                value={form.phone}
                onChange={(e) => {
                  // only allow digits
                  const digits = e.target.value.replace(/\D/g, '').slice(0, 10)
                  setForm((prev) => ({ ...prev, phone: digits }))
                  setErrors((prev) => ({ ...prev, phone: '' }))
                }}
                aria-invalid={!!errors.phone}
                aria-describedby="err-phone"
              />
              <span className="form-error" id="err-phone" role="alert">
                {errors.phone}
              </span>
            </div>
            <div className="form-field">
              <label htmlFor="website">Business Website (Optional)</label>
              <input
                type="url"
                id="website"
                name="website"
                placeholder="e.g. www.yourbusiness.com"
                value={form.website}
                onChange={handleChange}
                aria-describedby="err-website"
              />
              <span className="form-error" id="err-website" role="alert" />
            </div>
          </div>

          <div className="form-row">
            <div className="form-field">
              <label htmlFor="business_type">Business Type</label>
              <select
                id="business_type"
                name="business_type"
                value={form.business_type}
                onChange={handleChange}
              >
                <option value="">Select industry</option>
                <option>Clinic / Doctor</option>
                <option>Restaurant / Food</option>
                <option>Retail / E-commerce</option>
                <option>Real Estate</option>
                <option>Service Provider</option>
                <option>B2B / Corporate</option>
                <option>Other</option>
              </select>
            </div>
            <div className="form-field">
              <label htmlFor="budget">
                Estimated Budget <span aria-hidden="true">*</span>
              </label>
              <select
                id="budget"
                name="budget"
                required
                value={form.budget}
                onChange={handleChange}
                aria-invalid={!!errors.budget}
                aria-describedby="err-budget"
              >
                <option value="">Select your budget</option>
                <option>Under ₹5,000</option>
                <option>₹5,000 - ₹15,000</option>
                <option>₹15,000 - ₹30,000</option>
                <option>₹30,000 - ₹1,00,000</option>
                <option>₹1,00,000+</option>
              </select>
              <span className="form-error" id="err-budget" role="alert">
                {errors.budget}
              </span>
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="message">
              What is your biggest online challenge? <span aria-hidden="true">*</span>
            </label>
            <select
              id="message"
              name="message"
              required
              value={form.message}
              onChange={handleChange}
              aria-invalid={!!errors.message}
              aria-describedby="err-message"
            >
              <option value="">Select your main challenge</option>
              <option>I don't have a website yet.</option>
              <option>My website looks outdated or slow.</option>
              <option>I'm not getting enough traffic from Google.</option>
              <option>I'm not showing up on Google Maps.</option>
              <option>My website gets visitors, but no enquiries.</option>
              <option>Other</option>
            </select>
            <span className="form-error" id="err-message" role="alert">
              {errors.message}
            </span>
          </div>

          <div className="form-field">
            <label htmlFor="details">Anything else we should know? (Optional)</label>
            <textarea
              id="details"
              name="details"
              rows={2}
              placeholder="Briefly explain your goal..."
              value={form.details}
              onChange={handleChange}
            />
          </div>

          <label className="form-consent">
            <input
              type="checkbox"
              id="consent"
              name="consent"
              checked={form.consent}
              onChange={handleChange}
              aria-describedby="err-consent"
            />
            <span>I agree to be contacted regarding my free audit.</span>
          </label>
          <span className="form-error" id="err-consent" role="alert">
            {errors.consent}
          </span>

          {submitError && (
            <div className="contact-form__error" role="alert">
              {submitError}
            </div>
          )}

          <button
            type="submit"
            className="btn btn--primary btn--lg contact-form__submit"
            id="submit-btn"
            disabled={isSubmitting}
            aria-busy={isSubmitting}
          >
            <span className="contact-form__label">
              {isSubmitting ? 'Sending...' : 'Get My Free Audit'}
            </span>
            <svg
              className="btn__arrow"
              width="18"
              height="18"
              viewBox="0 0 16 16"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3 8h10M9 4l4 4-4 4"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </button>

          {showSuccess && (
            <div
              className={`success-modal-overlay ${showSuccess ? 'is-active' : ''}`}
              id="success-modal"
              aria-hidden={!showSuccess}
            >
              <div className="success-modal-box">
                <div className="success-modal-icon">
                  <svg
                    width="32"
                    height="32"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M20 6L9 17l-5-5" />
                  </svg>
                </div>
                <h3>Request Received!</h3>
                <p>
                  Thank you, <strong id="success-name">{successName}</strong>. We are
                  reviewing your details and will send your FREE Business Growth Audit
                  within 24 hours.
                </p>
                <button
                  type="button"
                  className="btn btn--primary"
                  id="close-success-btn"
                  style={{ width: '100%', marginTop: '1rem' }}
                  onClick={() => setShowSuccess(false)}
                >
                  Got it, Thanks!
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </section>
  )
}