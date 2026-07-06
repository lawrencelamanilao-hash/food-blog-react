import { FaFacebookF, FaInstagram, FaTwitter } from 'react-icons/fa'
import { Link } from 'react-router-dom'

// Purpose: Displays the footer with navigation, categories, and social links.
// Props: None.
// Logic: Uses shared route links and simple static category lists.
function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <Link to="/" className="logo footer-logo">
            <span className="logo-mark">FJ</span>
            <span>
              <strong>Foodie&apos;s Journal</strong>
              <small>Recipes & stories</small>
            </span>
          </Link>
          <p className="footer-copy">
            Discover new flavors, charming food stories, and vibrant kitchen inspiration.
          </p>
        </div>

        <div>
          <h3>Quick Links</h3>
          <ul className="footer-list">
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About</Link></li>
            <li><Link to="/blog">Blog</Link></li>
            <li><Link to="/contact">Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3>Trending Categories</h3>
          <ul className="footer-list">
            <li><Link to="/categories">Breakfast</Link></li>
            <li><Link to="/categories">Lunch</Link></li>
            <li><Link to="/categories">Desserts</Link></li>
            <li><Link to="/categories">Drinks</Link></li>
          </ul>
        </div>

        <div>
          <h3>Follow</h3>
          <div className="social-links">
            <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook"><FaFacebookF /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram"><FaInstagram /></a>
            <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter"><FaTwitter /></a>
          </div>
        </div>
      </div>
      <div className="container footer-bottom">
        <p>© 2026 Foodie&apos;s Journal. All rights reserved.</p>
      </div>
    </footer>
  )
}

export default Footer
