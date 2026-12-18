import { useScrollReveal } from '../hooks/useScrollReveal'
import Hero from '../sections/Hero'
import Services from '../sections/Services'
import WeddingPromo from '../sections/WeddingPromo'
import Pricing from '../sections/Pricing'
import Portfolio from '../sections/Portfolio'
import WhyUs from '../sections/WhyUs'
import Process from '../sections/Process'
import TechStack from '../sections/TechStack'
import Testimonials from '../sections/Testimonials'
import Faq from '../sections/Faq'
import Contact from '../sections/Contact'

export default function Home() {
    
  useScrollReveal()
  return (
    <>
      <Hero />
      <Services />
      <WeddingPromo />
      <Pricing />
      <Portfolio />
      <WhyUs />
      <Process />
      <TechStack />
      <Testimonials />
      <Faq />
      <Contact />
    </>
  )
}