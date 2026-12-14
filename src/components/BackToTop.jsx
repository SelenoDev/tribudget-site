import { useState, useEffect } from 'react'

function scrollToTop() {
  window.scrollTo({ top: 0 })
}

function BackToTop() {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    function handleScroll() {
      setIsVisible(window.scrollY > 300)
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()

    return () => {
      window.removeEventListener('scroll', handleScroll)
    }
  }, [])

  if (!isVisible) return null

  return (
    <button
      type="button"
      className="back-to-top"
      onClick={scrollToTop}
      aria-label="Back to top"
    >
      <i className="bi bi-arrow-up" aria-hidden="true"></i>
    </button>
  )
}

export default BackToTop