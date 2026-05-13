import ScrollProgress from '@/components/ScrollProgress'
import FloatingCTA    from '@/components/FloatingCTA'
import Navbar         from '@/components/Navbar'

import Hero           from '@/sections/Hero'
import Ticker         from '@/sections/Ticker'
import About          from '@/sections/About'
import Services       from '@/sections/Services'
import Process        from '@/sections/Process'
import Differentials  from '@/sections/Differentials'
import Portfolio      from '@/sections/Portfolio'
import Testimonials   from '@/sections/Testimonials'
import FAQ            from '@/sections/FAQ'
import CTABand        from '@/sections/CTABand'
import Contact        from '@/sections/Contact'
import Footer         from '@/sections/Footer'

export default function HomePage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />

      <main>
        <Hero />
        <Ticker />
        <About />
        <Services />
        <Process />
        <Differentials />
        <Portfolio />
        <Testimonials />
        <FAQ />
        <CTABand />
        <Contact />
      </main>

      <Footer />
      <FloatingCTA />
    </>
  )
}
