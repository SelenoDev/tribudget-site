import dashboard from '../assets/dashboard.png'
import paycheck from '../assets/paycheck-log.png'
import cashflow from '../assets/cash-flow.png'
import bills from '../assets/bill-reminders.png'

function Gallery() {
  const screenshots = [
    { image: dashboard, title: 'Dashboard' },
    { image: paycheck, title: 'Paycheck Log' },
    { image: cashflow, title: 'Cash Flow' },
    { image: bills, title: 'Bill Reminders' }
  ]

  return (
    <section id="gallery" className="gallery-section">
      <div className="container">

        <h2 className="section-title">Explore the App</h2>

        <p className="gallery-description">
          Everything you need to manage your money in one place.
        </p>

        <div className="app-gallery">
          {screenshots.map((screenshot) => (
            <div className="gallery-item" key={screenshot.title}>
              <img
                src={screenshot.image}
                alt={screenshot.title}
                className="img-fluid"
                loading="lazy"
              />
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Gallery