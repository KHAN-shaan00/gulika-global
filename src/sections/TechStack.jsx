
import './TechStack.css'
const STACK = ['HTML5 / CSS3 / JS', 'React', 'Node.js', 'PHP', 'WordPress', 'WooCommerce', 'MySQL', 'MongoDB', 'React Native', 'Flutter', 'REST APIs', 'Razorpay / Stripe']

export default function TechStack() {
  return (
    <section className="stack">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="section-eyebrow">Technology</p>
          <h2 className="section-title">Proven, modern, and maintainable</h2>
          <p className="section-lead">
            We use widely supported tools chosen for reliability, performance and long-term support — not the trendiest thing this week.
          </p>
        </header>
        <ul className="stack__grid" role="list">
          {STACK.map((s, i) => (
            <li key={s} className="stack__chip reveal" data-delay={(i % 4) + 1}>
              <span className="stack__dot" />{s}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}