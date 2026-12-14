function FeatureCard({ icon, title, description }) {
  return (
    <div className="feature-card">
      <i className={`bi ${icon}`} aria-hidden="true"></i>

      <h3>{title}</h3>

      <p>{description}</p>
    </div>
  )
}

export default FeatureCard