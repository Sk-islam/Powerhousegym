import React, { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import Facilities from './components/Facilities.jsx'
import Training from './components/Training.jsx'
import InstagramReels from './components/InstagramReels.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'
import Reviews from './components/Reviews.jsx'
import CTA from './components/CTA.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'
import Logo from './components/Logo.jsx'

export default function App() {
  const [loading, setLoading] = useState(true)
  useEffect(() => { const t = setTimeout(() => setLoading(false), 1000); return () => clearTimeout(t) }, [])
  return (
    <>
      <AnimatePresence>
        {loading && (
          <motion.div className="loader" exit={{ y: '-100%' }} transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}>
            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6 }}><Logo /></motion.div>
            <div className="loader-bar"><i /></div>
          </motion.div>
        )}
      </AnimatePresence>
      <a href="#about" className="skip">Skip to content</a>
      <Navbar />
      <main>
        <Hero /><About /><Facilities /><Training /><InstagramReels /><WhyChooseUs /><Reviews /><CTA /><Contact />
      </main>
      <Footer />
    </>
  )
}
