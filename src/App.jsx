/* Initiate components */

import { Routes, Route } from 'react-router'

import Navbar from "./components/Navbar.jsx"
import Footer from './components/Footer.jsx'
import BackToTop from './components/BackToTop.jsx'
import ScrollToTop from './components/ScrollToTop.jsx'

import Home from './pages/Home.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'
import Support from './pages/Support.jsx'
import NotFound from './pages/NotFound.jsx'

function App() {
  return (

    <>
    <ScrollToTop />
    <Navbar/>
    
    <main>

      <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/privacy" element={<Privacy />} />
            <Route path="/terms" element={<Terms />} />
            <Route path="/support" element={<Support />} />
            <Route path="*" element={<NotFound />} />
        </Routes>
    </main>

    <Footer/>
   <BackToTop/> 
    </>

  )
} // end app

export default App