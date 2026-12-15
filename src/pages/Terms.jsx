import { Link } from 'react-router'

function Terms() {
  return (
    <section className="legal-section">
      <div className="container">

        <h1>Terms of Use</h1>
        <p>Last updated: December 14, 2026</p>

        <p>
          These Terms of Use govern your access to and use of
          TriBudget™, a personal financial management application
          developed by Seleno Development, and its associated website.
          By using TriBudget, you agree to these Terms of Use.
        </p>

        <h2>1. Description of the Service</h2>

        <p>
          TriBudget is designed to help users organize and manage
          their personal finances through tools for:
        </p>

        <ul>
          <li>Paycheck planning and income tracking</li>
          <li>Budgeting and expense organization</li>
          <li>Bill tracking and payment reminders</li>
          <li>Debt management</li>
          <li>Cash flow calculations</li>
          <li>Financial news and information</li>
        </ul>

        <p>
          TriBudget is not a banking institution, payment processor
          or financial advisory service.
        </p>

        <h2>2. Financial Disclaimer</h2>

        <p>
          TriBudget is provided for informational, educational
          and personal financial organization purposes only.
          Nothing within the application constitutes professional
          financial, investment, tax or legal advice.
        </p>

        <p>
          Calculations, estimates and financial summaries are
          based on information entered by the user and may
          contain inaccuracies.
        </p>

        <p>
          Users are responsible for verifying their financial
          information and making their own financial decisions.
        </p>

        <h2>3. User Responsibilities</h2>

        <p>By using TriBudget, you agree to:</p>

        <ul>
          <li>Use the application for lawful purposes.</li>
          <li>Maintain the accuracy of your financial records.</li>
          <li>Protect access to your device and application data.</li>
          <li>Maintain backups of important financial information.</li>
          <li>Not interfere with or misuse the application.</li>
        </ul>

        <h2>4. Data Storage and Backups</h2>

        <p>
          Personal financial records are stored locally on
          your device. TriBudget does not maintain a centralized
          copy of your personal budgeting records.
        </p>

        <p>
          Device failure, application removal, accidental deletion
          or operating system changes may result in data loss.
          Users are encouraged to maintain regular backups of
          their financial information.
        </p>

        <h2>5. Bill Reminders and Notifications</h2>

        <p>
          TriBudget provides reminders as a convenience.
          Notification delivery may depend on device permissions,
          operating system settings and other technical factors.
        </p>

        <p>
          Users remain responsible for making payments on time
          and verifying their financial obligations independently
          of application reminders.
        </p>

        <h2>6. In-App Purchases</h2>

        <p>
          TriBudget may offer additional features through
          in-app purchases. Pricing and purchase conditions
          are displayed before completing a transaction.
        </p>

        <p>
          Purchases are processed through the Apple App Store
          or Google Play and are subject to the applicable
          platform's payment and refund policies.
        </p>

        <p>
          If recurring subscriptions are offered, renewal and
          cancellation conditions will be disclosed at the
          time of purchase. Users may manage subscriptions
          through their respective app store accounts.
        </p>

        <h2>7. Advertisements</h2>

        <p>
          TriBudget displays advertisements through Google AdMob.
          Seleno Development does not endorse or guarantee
          products or services advertised by third parties.
        </p>

        <p>
          Interactions with advertisements and external services
          are subject to their respective terms and privacy policies.
        </p>

        <h2>8. Third-Party Content</h2>

        <p>
          TriBudget may display financial news, articles and
          information obtained from external providers.
        </p>

        <p>
          Seleno Development does not guarantee the accuracy,
          completeness or timeliness of third-party content.
          Such content does not constitute an endorsement
          or financial recommendation.
        </p>

        <h2>9. Intellectual Property</h2>

        <p>
          The TriBudget application, branding, original designs,
          graphics and software are owned by Seleno Development
          or their respective licensors.
        </p>

        <p>
          Users may not reproduce, redistribute, modify or
          commercially exploit proprietary application materials
          without prior permission, except as permitted by law
          or applicable software licenses.
        </p>

        <p>
          Users retain ownership of the personal financial
          information they enter into the application.
        </p>

        <h2>10. Availability and Updates</h2>

        <p>
          We may update, modify, improve or discontinue
          application features over time.
        </p>

        <p>
          We do not guarantee uninterrupted availability,
          compatibility with every device or error-free operation.
        </p>

        <h2>11. Limitation of Liability</h2>

        <p>
          To the extent permitted by applicable law, Seleno
          Development shall not be liable for losses resulting
          from inaccurate user information, missed payments,
          financial decisions, data loss, technical interruptions
          or reliance on third-party content.
        </p>

        <p>
          Nothing in these terms excludes or limits any
          consumer rights or liabilities that cannot legally
          be excluded or limited.
        </p>

        <h2>12. Privacy</h2>

        <p>
          Information about how TriBudget handles personal
          information is available in our{' '}
          <Link to="/privacy">Privacy Policy</Link>.
        </p>

        <h2>13. Changes to These Terms</h2>

        <p>
          These Terms of Use may be updated to reflect changes
          to the application, services or applicable legal
          requirements. Updated terms will be published on
          this page with a revised date.
        </p>

        <h2>14. Contact Us</h2>

        <p>
          If you have questions about these Terms of Use,
          please contact:
        </p>

        <p>
          <strong>Seleno Development</strong>
          <br />
          Email:{' '}
          <a href="mailto:selenodevelopment@gmail.com">
            selenodevelopment@gmail.com
          </a>
          <br />
          Website:{' '}
          <a href="https://tribudget.com">
            tribudget.com
          </a>
        </p>

      </div>
    </section>
  )
}

export default Terms