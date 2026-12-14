/* Initiate components */

import Navbar from "./components/Navbar.jsx"
import Hero from './components/Hero.jsx'
import Features from './components/Features.jsx'
import Gallery from './components/Gallery.jsx'
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'

function App() {
  return (

    <>
    <Navbar/>
    
    <main>

      <Hero/>
      <Features/>
      <Gallery/>

    </main>

    <Footer/>
   <BackToTop/> 
    </>

  )
} // end app

export default App