import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Stats from './components/Stats'
import About from './components/About'
import Founder from './components/Founder'
import Services from './components/Services'
import Programs from './components/Programs'
import Projects from './components/Projects'
import WhyChooseUs from './components/WhyChooseUs'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="relative min-h-screen bg-white">
      {/* Subtle fixed Step1 Solutions watermark background supporting the white theme */}
      <div
        aria-hidden="true"
        className="fixed inset-0 z-0 pointer-events-none select-none flex items-center justify-center overflow-hidden bg-white"
      >
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(53,109,255,0.035) 0%, rgba(255,255,255,0) 68%)',
          }}
        />
        <img
          src={`${import.meta.env.BASE_URL}step1-logo-bg.png`}
          alt=""
          className="w-[min(86vw,1040px)] h-auto object-contain opacity-[0.20]"
        />
      </div>

      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Stats />
          <About />
          <Founder />
          <Services />
          <Programs />
          <Projects />
          <WhyChooseUs />
          <Testimonials />
          <FAQ />
          <Contact />
        </main>
        <Footer />
      </div>
    </div>
  )
}
