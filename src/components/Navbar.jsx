import logo from '../assets/tribudget-logo.svg'
import { Link, NavLink } from 'react-router'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md tribudget-navbar" data-bs-theme="dark">
      <div className="container">

        <Link className="navbar-brand d-flex align-items-center gap-2" to="/">
            <img src={logo} alt="" width="32" height="32" />
            <span>TriBudget</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarMenu"
          aria-controls="navbarMenu"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarMenu">
          
          <ul className="navbar-nav ms-auto">

            <li className="nav-item">
              <NavLink className="nav-link" to="/" end>
              Home
              </NavLink>
              </li>

            <li className="nav-item">
              <a className="nav-link" href="/#features">
              Features
              </a>
              </li>

            <li className="nav-item">
              <a className="nav-link" href="/#gallery">
              Explore the App
              </a>
            </li>
          </ul>

        </div>

      </div>
    </nav>
  )
}

export default Navbar


