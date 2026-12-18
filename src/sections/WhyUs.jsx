
import './WhyUs.css'
const ITEMS = [
  { title: 'Actionable Recommendations', desc: "We don't just give you a report. We give you the top 3 things to fix immediately to start seeing results." },
  { title: 'Responsive on every device', desc: "Tested on real phones and tablets — because that's where most of your customers are." },
  { title: 'Custom designs, not templates', desc: "Whether it's a Static site or a WordPress Pro build, every project is designed around your business, not a reskinned theme." },
  { title: 'Clear, reliable communication', desc: 'Updates you can actually read. Reply by WhatsApp or email — usually within a business day.' },
  { title: 'You own everything', desc: "Domain, website code, and accounts are in your name. We don't lock you into a proprietary system." },
  { title: 'Support after launch', desc: 'From our Basic package to Enterprise apps, every plan includes post-launch support. No ghosting after the final payment.' },
]

export default function WhyUs() {
  return (
    <section className="why" id="about">
      <div className="container why__inner">
        <div className="why__head">
          <p className="section-eyebrow reveal">Why choose us</p>
          <h2 className="section-title reveal" data-delay="1">We fix what others miss.</h2>
          <p className="section-lead reveal" data-delay="2">
            Most agencies just build a website and leave. We start by auditing your current online presence to find exactly why you aren't getting customers — then we build the solution.
          </p>
          <a href="#contact" className="btn btn--primary btn--lg reveal" data-delay="3" style={{ marginTop: '1.5rem' }}>
            Claim Your Free Audit
            <svg className="btn__arrow" width="18" height="18" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </a>
        </div>
        <ul className="why__grid" role="list">
          {ITEMS.map((it, i) => (
            <li key={it.title} className="why__item reveal" data-delay={(i % 3) + 1}>
              <span className="why__icon" aria-hidden="true">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1 3-6z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
                </svg>
              </span>
              <h3 className="why__title">{it.title}</h3>
              <p className="why__desc">{it.desc}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}