import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "./Footer.css";
import logo from './Photos/logo.webp';

export default function Footer() {
  const [year, setYear] = useState(new Date().getFullYear());

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  return (
    <footer className="footer">
      <div className="container footer__inner">
        {/* Brand Column */}
        <div className="footer__brand">
          <Link to="/" className="brand brand--footer" aria-label="Gulika Global — home">
            <span className="brand__mark" aria-hidden="true">
              <img
                src={logo}
                className="brand__logo"
              />
            </span>
            <span className="brand__name">
              Gulika Global<span className="brand__accent">.</span>
            </span>
          </Link>

          <p className="footer__tagline">
            Premium websites and apps — built properly, priced honestly.
          </p>

          <div className="footer__address">
            <h4
              className="footer__title"
              style={{ marginTop: "1.5rem", marginBottom: "0.5rem" }}
            >
              Head Office
            </h4>
            <p
              style={{
                color: "var(--text-on-dark-muted)",
                fontSize: "0.875rem",
                lineHeight: 1.6,
                maxWidth: "250px",
              }}
            >
              Civil Lines, Near Elite Crossing,
              <br />
              Jhansi, Uttar Pradesh 284001, India
            </p>
          </div>
        </div>

        {/* Services Column */}
        <nav className="footer__col" aria-label="Services">
          <h3 className="footer__title">Services</h3>
          <ul role="list">
            <li><Link to="/#services">Website development</Link></li>
            <li><Link to="/#services">WordPress</Link></li>
            <li><Link to="/#services">E-commerce</Link></li>
            <li><Link to="/#services">Web applications</Link></li>
            <li><Link to="/#services">Mobile apps</Link></li>
            <li><Link to="/#services">Maintenance</Link></li>
          </ul>
        </nav>

        {/* Company Column */}
        <nav className="footer__col" aria-label="Quick links">
          <h3 className="footer__title">Company</h3>
          <ul role="list">
            <li><Link to="/#about">About</Link></li>
            <li><Link to="/#pricing">Pricing</Link></li>
            <li><Link to="/#portfolio">Portfolio</Link></li>
            <li><Link to="/#faq-list">FAQ</Link></li>
            <li><Link to="/#contact">Contact</Link></li>
            <li><Link to="/founders">Founders</Link></li>
          </ul>
        </nav>

        {/* Get in Touch Column */}
        <div className="footer__col">
          <h3 className="footer__title">Get in touch</h3>
          <ul role="list">
            <li>
              <a href="mailto:hello@gulikaglobal.com">hello@gulikaglobal.com</a>
            </li>
            <li>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "#94A3B8",
                  display: "block",
                  marginBottom: "2px",
                }}
              >
                Etawah
              </span>
              <a href="tel:+919997230939">+91 99972 30939</a>
            </li>
            <li>
              <span
                style={{
                  fontSize: "0.75rem",
                  color: "#94A3B8",
                  display: "block",
                  marginBottom: "2px",
                }}
              >
                Jhansi
              </span>
              <a href="tel:+918953240719">+91 89532 40719</a>
            </li>
            <li style={{ marginTop: "0.5rem" }}>
              <a
                href="https://wa.me/919997230939"
                target="_blank"
                rel="noopener noreferrer"
                style={{ color: "var(--whatsapp)", fontWeight: 600 }}
              >
                Message on WhatsApp →
              </a>
            </li>
          </ul>

          <div className="footer__socials">
            <a
              href="https://linkedin.com/company/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
            >
              in
            </a>
            <a
              href="https://instagram.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              ig
            </a>
            <a
              href="https://x.com/yourprofile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="X (Twitter)"
            >
              x
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © <span id="footer-year">{year}</span> Gulika Global Enterprises. All
            rights reserved.
          </p>
          <ul role="list">
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Terms &amp; Conditions</a></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}