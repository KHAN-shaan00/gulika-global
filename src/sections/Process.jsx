
import './Process.css'
const STEPS = [
  { num: '01', title: 'Consultation', desc: 'A free 15-minute call to understand your business, goals and budget. We recommend the right scope.' },
  { num: '02', title: 'Planning', desc: 'Sitemap, page-by-page wireframe and a written project plan — approved before any design begins.' },
  { num: '03', title: 'UI/UX design', desc: 'You see key screens first. Iterate with us at the design stage — much easier than after code.' },
  { num: '04', title: 'Development', desc: 'Clean, semantic code with SEO structure, WhatsApp, forms and analytics built in from day one.' },
  { num: '05', title: 'Testing', desc: 'Cross-browser, real-device testing. Forms, links and page speed checked before launch.' },
  { num: '06', title: 'Deployment & support', desc: 'We publish the site, hand over every credential, and stay available for the next 30 days.' },
]

export default function Process() {
  return (
    <section className="process">
      <div className="container">
        <header className="section-head section-head--center reveal">
          <p className="section-eyebrow">How we work</p>
          <h2 className="section-title">A clear path from idea to launch</h2>
          <p className="section-lead">No black boxes. You'll always know what stage we're in and what comes next.</p>
        </header>
        <ol className="process__steps" role="list">
          {STEPS.map((s, i) => (
            <li key={s.num} className="process__step reveal" data-delay={(i % 4) + 1}>
              <span className="process__num">{s.num}</span>
              <h3 className="process__title">{s.title}</h3>
              <p className="process__desc">{s.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}