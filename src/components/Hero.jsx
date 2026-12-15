function Hero() {
  return (
    <section id="home" className="hero-section">
      <div className="container">
        <div className="row align-items-center">

          {/* Text content */}
          <div className="col-12 col-lg-6 hero-content">

            <span className="hero-tagline">Smarter Personal Finance</span>

            <h1>Take control of your finances.</h1>

            <p>
              TriBudget™ is a personal budgeting app designed
              to make everyday money management simpler.
              Track bills, organize paychecks, understand
              your cash flow, and stay on top of upcoming
              expenses from one place.
            </p>

            <span className="hero-button">
              Coming Soon
            </span>

          </div>

          {/* App mockup */}
          <div className="col-12 col-lg-6 hero-visual">

            <div className="hero-shape"></div>

            <img
            src="/mockup-tri1.webp"
            alt="TriBudget app preview"
            className="img-fluid hero-image"
            width={600}
            height={1246}
            loading="eager"
            fetchPriority="high"
            />

          </div>

        </div>
      </div>
    </section>
  )
}

export default Hero