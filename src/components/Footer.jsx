import { Link } from 'react-router-dom'
import './Footer.css'

function Footer() {
  return (
    <footer className="footer">
      <span className="footer__logo">avinut</span>
      <nav className="footer__nav">
        <Link to="/">Home</Link>
        <Link to="/product">Product</Link>
      </nav>
      <p className="footer__copy">&copy; {new Date().getFullYear()} Avinut. All rights reserved.</p>
    </footer>
  )
}

export default Footer
