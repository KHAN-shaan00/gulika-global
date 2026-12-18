import { useState } from 'react'
import './Faq.css'
const FAQS = [
  { q: 'Is the Growth Audit really free?', a: 'Yes, 100% free with no obligation. We provide a short report with your website review, Google profile audit, and 3 actionable recommendations. If you want us to implement them, we can quote you. If not, you keep the report.' },
  { q: 'What does a website cost?', a: 'Our packages start from ₹4,999 for a Static Website, ₹11,999 for WordPress Starter, ₹19,999 for WordPress Professional, and ₹99,999 for Custom Web + Mobile Apps. The final cost depends on your exact requirements.' },
  { q: 'How long does a project take?', a: 'Static websites go live in about 3–5 working days. WordPress sites take 7–10 working days. Custom web applications and mobile apps are quoted per scope after discovery.' },
  { q: "Who owns the website once it's built?", a: 'You do — entirely. Domain, code, database and every account are handed over in your name once the project is paid for. We don\'t lock you into a proprietary system.' },
  { q: 'Do you offer support after launch?', a: 'Yes — our WordPress Professional and Enterprise packages include 30-day post-launch support. For other packages, we offer ongoing monthly maintenance plans covering updates, backups, and priority help.' },
  { q: 'Are there any hidden or third-party costs?', a: 'No hidden charges from our side. However, third-party costs like premium plugin licenses, payment gateway transaction fees, app store developer fees, and taxes are extra and will be listed transparently in your quote.' },
]

export default function Faq() {
  const [openIndex, setOpenIndex] = useState(null)
  return (
    <section className="faq">
      <div className="container faq__inner">
        <div className="faq__head">
          <p className="section-eyebrow reveal">FAQ</p>
          <h2 className="section-title reveal" data-delay="1">Questions before you decide</h2>
          <p className="section-lead reveal" data-delay="2">
            The honest answers to the questions we hear most often. Still unsure? Message us on WhatsApp — a real person replies.
          </p>
        </div>
        <div className="faq__list" id="faq-list">
          {FAQS.map((f, i) => (
            <details
              key={f.q}
              className="faq__item reveal"
              data-delay={i % 3}
              open={openIndex === i}
              onToggle={(e) => {
                if (e.target.open) setOpenIndex(i)
                else if (openIndex === i) setOpenIndex(null)
              }}
            >
              <summary className="faq__q">
                <span>{f.q}</span>
                <span className="faq__icon" aria-hidden="true" />
              </summary>
              <div className="faq__a"><p>{f.a}</p></div>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}