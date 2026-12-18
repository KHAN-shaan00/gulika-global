import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Navbar.css'
import logo from './Photos/logo.webp';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    // close menu on route change
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    document.body.classList.toggle('menu-open', open)
    return () => document.body.classList.remove('menu-open')
  }, [open])

  const headerClasses = [
    'site-header',
    scrolled ? 'is-scrolled' : '',
    open ? 'menu-open' : '',
  ].filter(Boolean).join(' ')

  const closeMenu = () => setOpen(false)

  return (
    <header className={headerClasses} id="site-header">
      <nav className="nav container" aria-label="Primary navigation">
        <Link to="/" className="brand" aria-label="Gulika Global Enterprices — home">
          <img src={logo} alt="Gulika Global Enterprises Logo" className="brand__logo" />
          <span className="brand__name">Gulika Global<span className="brand__accent">.</span></span>
        </Link>

        <ul className="nav__links" role="list">
          <li><Link to="/" className="nav__link">Home</Link></li>
          <li><Link to="/#services" className="nav__link">Services</Link></li>
          <li>
            <Link
              to="/#wedding-invitation"
              className="nav__link"
              style={{ color: '#D97706', fontWeight: 700 }}
            >
              Wedding Invite{' '}
              <span style={{
                background: '#FEF3C7', color: '#B45309', fontSize: '0.65rem',
                padding: '2px 6px', borderRadius: 4, marginLeft: 4,
                border: '1px solid #FDE68A',
              }}>₹499</span>
            </Link>
          </li>
          <li><Link to="/#pricing" className="nav__link">Pricing</Link></li>
          <li><Link to="/#portfolio" className="nav__link">Portfolio</Link></li>
          <li>
            <NavLink to="/founders" className={({ isActive }) => `nav__link ${isActive ? 'is-active' : ''}`}>
              Founders
            </NavLink>
          </li>
        </ul>

        <Link to="/#contact" className="btn btn--primary nav__cta">
          Get Free Audit
          <svg className="btn__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>

        <button
          className="nav__toggle"
          type="button"
          aria-label="Open menu"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
          <span className="nav__toggle-bar" />
        </button>
      </nav>

      <div className={`mobile-menu ${open ? 'is-open' : ''}`} id="mobile-menu" aria-hidden={!open}>
        <ul className="mobile-menu__links" role="list">
          <li><Link to="/" className="mobile-menu__link" onClick={closeMenu}>Home</Link></li>
          <li><Link to="/#services" className="mobile-menu__link" onClick={closeMenu}>Services</Link></li>
          <li>
            <Link to="/#wedding-invitation" className="mobile-menu__link mobile-menu__link--highlight" onClick={closeMenu}>
              Wedding Invitation (₹499) →
            </Link>
          </li>
          <li><Link to="/#pricing" className="mobile-menu__link" onClick={closeMenu}>Pricing</Link></li>
          <li><Link to="/#portfolio" className="mobile-menu__link" onClick={closeMenu}>Portfolio</Link></li>
          <li><Link to="/#about" className="mobile-menu__link" onClick={closeMenu}>Why Us</Link></li>
          <li><Link to="/founders" className="mobile-menu__link" onClick={closeMenu}>Founders</Link></li>
        </ul>
        <Link to="/#contact" className="btn btn--primary mobile-menu__cta" onClick={closeMenu}>
          Get Free Audit
          <svg className="btn__arrow" width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
      </div>
    </header>
  )
}