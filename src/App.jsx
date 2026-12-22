import { business } from './config/business.js'
import ActionBar from './components/ActionBar.jsx'
import About from './components/About.jsx'
import Contact from './components/Contact.jsx'
import Faq from './components/Faq.jsx'
import Footer from './components/Footer.jsx'
import Hero from './components/Hero.jsx'
import Navbar from './components/Navbar.jsx'
import Services from './components/Services.jsx'
import Testimonials from './components/Testimonials.jsx'
import WhyChooseUs from './components/WhyChooseUs.jsx'

export default function App() {
  return (
    <>
      <a className="skip-link" href="#contenido">
        {business.nav.skipToContent}
      </a>
      <Navbar />
      <main id="contenido">
        <Hero />
        <Services />
        <About />
        <WhyChooseUs />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ActionBar />
    </>
  )
}
