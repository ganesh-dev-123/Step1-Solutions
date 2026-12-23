import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Menu, X, ArrowRight } from 'lucide-react'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Programs', href: '#programs' },
  { label: 'Projects', href: '#projects' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeLink, setActiveLink] = useState('#home')

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 180, damping: 28, restDelta: 0.001 })

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navLinks.map(l => l.href.slice(1))
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveLink(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-40% 0px -45% 0px' }
    )
    sections.forEach(id => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  const handleNavClick = (href: string) => {
    setActiveLink(href)
    setMobileOpen(false)
    const id = href.slice(1)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center pt-4 px-4">
      <motion.nav
        initial={{ y: -70, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className={`relative w-full max-w-6xl rounded-2xl overflow-hidden transition-all duration-300 ${
          scrolled
            ? 'bg-white/92 backdrop-blur-xl shadow-[0_12px_40px_rgba(15,23,42,0.10)] border border-black/8'
            : 'bg-white/75 backdrop-blur-md shadow-[0_4px_24px_rgba(15,23,42,0.05)] border border-white/80'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 py-3">
          {/* Logo */}
          <button
            onClick={() => handleNavClick('#home')}
            className="flex items-center gap-3 group shrink-0"
          >
            <div className="w-9 h-9 bg-[#356DFF] rounded-xl flex items-center justify-center font-black text-white text-sm tracking-tight shadow-sm shadow-[#356DFF]/30">
              S1
            </div>
            <div className="hidden sm:block">
              <span className="text-[#151515] font-extrabold text-sm tracking-widest uppercase">
                STEP1 <span className="text-[#356DFF]">SOLUTIONS</span>
              </span>
            </div>
          </button>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map(link => {
              const isActive = activeLink === link.href
              return (
                <button
                  key={link.href}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative px-3.5 py-2 text-sm font-semibold rounded-xl transition-colors duration-200 ${
                    isActive
                      ? 'text-[#356DFF]'
                      : 'text-[#475569] hover:text-[#151515]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 bg-[#356DFF]/10 rounded-xl"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{link.label}</span>
                </button>
              )
            })}
          </div>

          {/* CTA + Mobile toggle */}
          <div className="flex items-center gap-2.5 shrink-0">
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => handleNavClick('#contact')}
              className="hidden sm:flex items-center gap-2 bg-[#151515] hover:bg-[#356DFF] text-white text-sm font-semibold px-5 py-2.5 rounded-xl transition-colors duration-200"
            >
              Get Started <ArrowRight size={15} />
            </motion.button>
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="lg:hidden text-[#151515] p-2 rounded-xl hover:bg-black/5 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Scroll progress bar */}
        <motion.div
          style={{ scaleX }}
          className="h-[2px] w-full bg-gradient-to-r from-[#356DFF] via-cyan-400 to-[#356DFF] origin-left"
        />

        {/* Mobile menu */}
        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="overflow-hidden border-t border-black/6 bg-white/95"
            >
              <div className="px-4 py-4 flex flex-col gap-1">
                {navLinks.map((link, i) => (
                  <motion.button
                    key={link.href}
                    initial={{ x: -16, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: i * 0.04 }}
                    onClick={() => handleNavClick(link.href)}
                    className={`text-left px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      activeLink === link.href
                        ? 'bg-[#356DFF]/10 text-[#356DFF]'
                        : 'text-[#475569] hover:bg-black/5 hover:text-[#151515]'
                    }`}
                  >
                    {link.label}
                  </motion.button>
                ))}
                <button
                  onClick={() => handleNavClick('#contact')}
                  className="mt-2 bg-[#356DFF] hover:bg-[#2558e8] text-white text-sm font-semibold px-4 py-3 rounded-xl flex items-center justify-center gap-2 transition-colors"
                >
                  Get Started <ArrowRight size={15} />
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>
    </header>
  )
}
