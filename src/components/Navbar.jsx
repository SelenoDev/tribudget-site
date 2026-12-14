import logo from '../assets/tribudget-logo.svg'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-md tribudget-navbar" data-bs-theme="dark">
      <div className="container">

        <a className="navbar-brand d-flex align-items-center gap-2" href="#home">
            <img src={logo} alt="" width="32" height="32" />
            <span>TriBudget</span>
        </a>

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
              <a className="nav-link" href="#home">Home</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#features">Features</a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="#download">Download</a>
            </li>
          </ul>
        </div>

      </div>
    </nav>
  )
}

export default Navbar


