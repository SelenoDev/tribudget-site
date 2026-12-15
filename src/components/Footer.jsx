import logo from '../assets/tribudget-logo.svg'
import { Link } from 'react-router'

function Footer() {
  return (
    <footer className="footer-section">
      <div className="container">

        <div className="row g-4">

          {/* Brand */}
          <div className="col-12 col-lg-6">

            <div className="footer-brand">
              <img src={logo} alt="" width="32" />
              <span>TriBudget</span>
            </div>

            <p>A product by Seleno Development.</p>
            <p>Take control of your finances.</p>

          </div>

          {/* Quick Links */}
          <div className="col-12 col-md-6 col-lg-3">

            <h3>Quick Links</h3>

            <ul>
              <li><a href="/">Home</a></li>
              <li><a href="#features">Features</a></li>
              <li><a href="#gallery">Explore the App</a></li>
            </ul>

          </div>

          {/* Support */}
          <div className="col-12 col-md-6 col-lg-3">

            <h3>Support</h3>

            <ul>
              <li><Link to="/privacy">Privacy Policy</Link></li>
              <li><Link to="/terms">Terms of Use</Link></li>
              <li><Link to="/support">Contact & Support</Link></li>
            </ul>

          </div>

        </div>

        <hr />

        <div className="footer-copyright">
          © {new Date().getFullYear()} Seleno Development.
          All rights reserved.
        </div>

      </div>
    </footer>
  )
}

export default Footer