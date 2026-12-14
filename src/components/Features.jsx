import FeatureCard from './FeatureCard.jsx'

function Features() {
  return (
    <section id="features" className="features-section">
      <div className="container">

        <h2 className="section-title">Key Features</h2>

        <div className="row g-3">

          <div className="col-12 col-md-6 col-lg-3">
            <FeatureCard
              icon="bi-calendar3"
              title="Paycheck Planning"
              description="Organize your income."
            />
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <FeatureCard
              icon="bi-receipt"
              title="Bill Tracking"
              description="Stay ahead of bills."
            />
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <FeatureCard
              icon="bi-wallet2"
              title="Debt Management"
              description="Track your progress."
            />
          </div>

          <div className="col-12 col-md-6 col-lg-3">
            <FeatureCard
              icon="bi-bar-chart-line"
              title="Monthly Cash Flow"
              description="Understand your spending."
            />
          </div>

        </div>
      </div>
    </section>
  )
}

export default Features