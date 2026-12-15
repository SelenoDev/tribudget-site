import { Link } from 'react-router'

function NotFound() {
  return (
    <section className="not-found-section">
      <div className="container">

        <span className="error-code">404</span>

        <h1>Page Not Found</h1>

        <p>
          The page you're looking for may have been
          moved, removed or doesn't exist.
        </p>

        <Link className="support-button" to="/">
          <i className="bi bi-house me-2" aria-hidden="true">
          Back to Home
          </i>
        </Link>

      </div>
    </section>
  )
}

export default NotFound