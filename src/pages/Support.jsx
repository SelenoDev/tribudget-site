import { Link } from 'react-router'

function Support() {
  return (
    <section className="support-section">
      <div className="container">

        <div className="support-header">
          <span>TRIBUDGET SUPPORT</span>
          <h1>How can we help?</h1>
          <p>
            Have a question, found an issue or want to
            suggest a new feature? We'd love to hear from you.
          </p>
        </div>

        <div className="row g-4">

          {/* Contact Support */}
          <div className="col-12 col-md-6">
            <div className="support-card">
              <i className="bi bi-envelope" aria-hidden="true"></i>
              <h2>Contact Support</h2>
              <p>
                Get assistance with TriBudget, report technical
                issues or ask questions about your purchases.
              </p>
              <a
                className="support-button"
                href="mailto:selenodevelopment@gmail.com?subject=TriBudget%20Support">
                Send an Email
              </a>
            </div>
          </div>

          {/* Feature Requests */}
          
          <div className="col-12 col-md-6">
            <div className="support-card">
              <i className="bi bi-lightbulb" aria-hidden="true"></i>
              <h2>Feature Requests</h2>
              <p>
                Help us improve TriBudget by sharing your
                ideas, suggestions and feedback.
              </p>
              <a
                className="support-button"
                href="mailto:selenodevelopment@gmail.com?subject=TriBudget%20Feature%20Request"
              >
                Share an Idea
              </a>
            </div>
          </div>

        </div>

        {/* Frequently Asked Questions */}
        <div className="support-faq">
          <h2>Frequently Asked Questions</h2>

          <details>
            <summary>Do I need an account to use TriBudget?</summary>
            <p>
              No. TriBudget does not require account registration
              or login to use its budgeting features.
            </p>
          </details>

          <details>
            <summary>Where is my financial information stored?</summary>
            <p>
              Your personal budgeting records are stored locally
              on your device.
            </p>
          </details>

          <details>
            <summary>Does TriBudget connect to my bank account?</summary>
            <p>
              No. You enter and manage your financial
              information manually.
            </p>
          </details>

          <details>
            <summary>How do I delete my financial data?</summary>
            <p>
              You can delete your locally stored financial
              records through the application.
            </p>
          </details>

          <details>
            <summary>How do I manage my purchases?</summary>
            <p>
              You can manage purchases and any applicable
              subscriptions through your Apple App Store
              or Google Play account.
            </p>
          </details>

          <details>
            <summary>Is my financial information shared with advertisers?</summary>
            <p>
              Your personal budgeting records are not shared
              with advertisers. For more information about
              advertising services, please review our{' '}
              <Link to="/privacy">Privacy Policy</Link>.
            </p>
          </details>

        </div>

      </div>
    </section>
  )
}

export default Support