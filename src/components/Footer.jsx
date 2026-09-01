import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { useInView } from '../hooks/useInView'
import { asset } from '../lib/asset'
import './Footer.css'

function SocialIcon({ label, children }) {
  return (
    <a href="#" className="footer__social-link" aria-label={label}>
      {children}
    </a>
  )
}

function Footer() {
  const [ref, inView] = useInView()
  const footerRef = useRef(null)
  const [atBottom, setAtBottom] = useState(false)

  useEffect(() => {
    const el = footerRef.current
    if (!el) return undefined

    const observer = new IntersectionObserver(
      ([entry]) => setAtBottom(entry.isIntersecting),
      { threshold: 0.2 }
    )

    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <footer className="footer" ref={footerRef}>
      <div className="footer__container">
        <div
          ref={ref}
          className={`footer__newsletter${inView ? ' is-visible' : ''}`}
        >
          <div className="footer__newsletter-info">
            <span
              className="footer__newsletter-icon"
              style={{
                maskImage: `url(${asset('/images/icons/icon-bird.svg')})`,
                WebkitMaskImage: `url(${asset('/images/icons/icon-bird.svg')})`,
              }}
            />
            <div>
              <p className="footer__newsletter-title">Subscribe to Our Newsletter</p>
              <p className="footer__newsletter-subtitle">
                Get tips, offers, and birding inspiration.
              </p>
            </div>
          </div>

          <form
            className="footer__newsletter-form"
            onSubmit={(e) => e.preventDefault()}
          >
            <input
              type="email"
              placeholder="Email Address"
              aria-label="Email Address"
              required
            />
            <button type="submit">Subscribe</button>
          </form>
        </div>

        <div className="footer__main">
          <div className="footer__brand">
            <img className="footer__logo" src={asset('/images/logo.png')} alt="Avinut" />
            <p className="footer__tagline">
              Clean, organic bird nutrition made with love — supporting
              healthier, happier birds every day.
            </p>
          </div>

          <nav className="footer__nav">
            <a href="#">Bird Foods</a>
            <a href="#">Fish Foods</a>
            <a href="#">Cat Foods</a>
            <a href="#">Small Animal Foods</a>
            <a href="#">Sale</a>
          </nav>

          <nav className="footer__nav">
            <a href="#">About Us</a>
            <Link to="/product">Products</Link>
            <a href="#">Contact</a>
          </nav>

          <div className="footer__social">
            <SocialIcon label="Facebook">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M13.5 21v-8h2.7l.4-3.1h-3.1V8c0-.9.25-1.5 1.55-1.5H16.7V3.7C16.4 3.65 15.4 3.55 14.25 3.55c-2.4 0-4.05 1.45-4.05 4.15V10H7.5v3.1h2.7V21z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="Instagram">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6">
                <rect x="3.5" y="3.5" width="17" height="17" rx="4.5" />
                <circle cx="12" cy="12" r="4.2" />
                <circle cx="17" cy="7" r="0.9" fill="currentColor" stroke="none" />
              </svg>
            </SocialIcon>
            <SocialIcon label="TikTok">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M15.5 3h2.4c.2 1.7 1.4 3.1 3.1 3.4v2.5c-1.2 0-2.3-.4-3.1-1v6.4c0 3-2.4 5.4-5.4 5.4S7 17.3 7 14.3c0-2.9 2.2-5.2 5-5.4v2.6a2.8 2.8 0 1 0 2.8 2.8V3z" />
              </svg>
            </SocialIcon>
            <SocialIcon label="X (Twitter)">
              <svg viewBox="0 0 24 24" fill="currentColor">
                <path d="M4 3.5h3.6l4 5.4 4.6-5.4H18l-6 7 6.6 9h-3.6l-4.3-5.8L6 20.5H4l6.3-7.4z" />
              </svg>
            </SocialIcon>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            Avinut&copy; {new Date().getFullYear()} |{' '}
            <a href="#">Terms &amp; Conditions</a> | <a href="#">Policies</a>
          </p>
        </div>
      </div>

      <a
        href="https://benrigaud.com"
        target="_blank"
        rel="noopener noreferrer"
        className={`built-by${atBottom ? ' is-visible' : ''}`}
      >
        Built by Ben
      </a>
    </footer>
  )
}

export default Footer
