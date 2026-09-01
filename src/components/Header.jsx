import { useState } from 'react'
import { Link } from 'react-router-dom'
import { asset } from '../lib/asset'
import './Header.css'

function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <header className="header">
      <div className="header__container">
        <Link to="/" className="header__logo" onClick={() => setIsMenuOpen(false)}>
          <img src={asset('/images/logo.png')} alt="Avinut" />
        </Link>

        <div className="header__right">
          <nav className="header__nav">
            <Link to="/">Home</Link>
            <Link to="/product">Product</Link>
          </nav>

          <div className="header__actions">
            <button type="button" className="header__cart" aria-label="Cart">
              <span
                className="header__cart-icon"
                style={{
                  maskImage: `url(${asset('/images/icons/icon-cart.svg')})`,
                  WebkitMaskImage: `url(${asset('/images/icons/icon-cart.svg')})`,
                }}
              />
            </button>

            <button
              type="button"
              className={`header__toggle${isMenuOpen ? ' is-open' : ''}`}
              aria-label="Toggle menu"
              aria-expanded={isMenuOpen}
              onClick={() => setIsMenuOpen((open) => !open)}
            >
              <span />
              <span />
              <span />
            </button>
          </div>
        </div>
      </div>

      <nav className={`header__mobile-nav${isMenuOpen ? ' is-open' : ''}`}>
        <Link to="/" onClick={() => setIsMenuOpen(false)}>
          Home
          <span
            className="header__mobile-nav-arrow"
            style={{
              maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
            }}
          />
        </Link>
        <Link to="/product" onClick={() => setIsMenuOpen(false)}>
          Product
          <span
            className="header__mobile-nav-arrow"
            style={{
              maskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
              WebkitMaskImage: `url(${asset('/images/icons/icon-chevron.svg')})`,
            }}
          />
        </Link>
      </nav>
    </header>
  )
}

export default Header
