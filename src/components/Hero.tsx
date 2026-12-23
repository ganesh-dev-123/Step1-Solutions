import { useRef, useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Play, Zap } from 'lucide-react'
import HeroCharacter from './HeroCharacter'

export default function Hero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const [videoOpen, setVideoOpen] = useState(false)

  const springConfig = { stiffness: 60, damping: 20, mass: 1 }
  const springX = useSpring(mouseX, springConfig)
  const springY = useSpring(mouseY, springConfig)

  const bgX = useTransform(springX, [-1, 1], [-12, 12])
  const bgY = useTransform(springY, [-1, 1], [-8, 8])
  const charX = useTransform(springX, [-1, 1], [-18, 18])
  const charY = useTransform(springY, [-1, 1], [-12, 12])

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    const handleMove = (e: MouseEvent) => {
      const rect = el.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width - 0.5) * 2
      const ny = ((e.clientY - rect.top) / rect.height - 0.5) * 2
      mouseX.set(nx)
      mouseY.set(ny)
    }
    const handleLeave = () => {
      mouseX.set(0)
      mouseY.set(0)
    }
    el.addEventListener('mousemove', handleMove)
    el.addEventListener('mouseleave', handleLeave)
    return () => {
      el.removeEventListener('mousemove', handleMove)
      el.removeEventListener('mouseleave', handleLeave)
    }
  }, [mouseX, mouseY])

  const handleExplore = () => {
    document.getElementById('programs')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-white pt-24 pb-8"
    >
      {/* Subtle background grid */}
      <motion.div
        style={{ x: bgX, y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `
              linear-gradient(rgba(53,109,255,0.8) 1px, transparent 1px),
              linear-gradient(90deg, rgba(53,109,255,0.8) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
      </motion.div>

      {/* Blue glow top-right */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#356DFF]/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#356DFF]/5 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center min-h-[calc(100vh-6rem)]">

          {/* LEFT: Text content */}
          <div className="flex flex-col justify-center order-2 lg:order-1">
            {/* Label pill */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="inline-flex items-center gap-2 bg-[#356DFF]/10 border border-[#356DFF]/20 text-[#356DFF] text-sm font-semibold px-4 py-2 rounded-full mb-8 w-fit"
            >
              <Zap size={14} fill="currentColor" />
              Innovate • Learn • Build
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="text-5xl sm:text-6xl xl:text-7xl font-black text-[#151515] leading-[1.0] tracking-tight mb-6"
            >
              Your First Step
              <br />
              Towards a
              <br />
              <span className="text-[#356DFF]">Smarter</span> Future.
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="text-[#A8B4C8] text-lg leading-relaxed mb-10 max-w-lg"
            >
              Learn new skills, build real-world projects and turn your ideas into
              innovation with Step1 Solutions.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="flex flex-wrap items-center gap-4"
            >
              <motion.button
                whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(53,109,255,0.4)' }}
                whileTap={{ scale: 0.97 }}
                onClick={handleExplore}
                className="flex items-center gap-2 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold px-7 py-4 rounded-2xl transition-colors duration-200 text-base"
              >
                Explore Programs <ArrowRight size={18} />
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setVideoOpen(true)}
                className="flex items-center gap-3 text-[#151515] font-semibold text-base group"
              >
                <span className="w-12 h-12 rounded-full border-2 border-[#151515]/20 flex items-center justify-center group-hover:border-[#356DFF] group-hover:bg-[#356DFF]/5 transition-all duration-200">
                  <Play size={16} fill="currentColor" className="ml-0.5" />
                </span>
                Watch Video
              </motion.button>
            </motion.div>

            {/* Brand tagline */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="mt-10 text-xs text-[#A8B4C8] font-medium tracking-widest uppercase"
            >
              Every Great Journey Starts With Step 1.
            </motion.p>
          </div>

          {/* RIGHT: Hero Character */}
          <motion.div
            style={{ x: charX, y: charY }}
            className="relative order-1 lg:order-2 flex items-center justify-center min-h-[480px]"
          >
            <HeroCharacter springX={springX} springY={springY} />
          </motion.div>
        </div>
      </div>

      {/* Video modal */}
      {videoOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setVideoOpen(false)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            onClick={e => e.stopPropagation()}
            className="bg-[#151515] rounded-2xl p-8 max-w-lg w-full text-center"
          >
            <div className="w-16 h-16 bg-[#356DFF]/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Play size={28} className="text-[#356DFF] ml-1" fill="currentColor" />
            </div>
            <h3 className="text-white font-bold text-xl mb-2">Coming Soon</h3>
            <p className="text-[#A8B4C8] text-sm mb-6">Our intro video will be available soon. Stay tuned!</p>
            <button
              onClick={() => setVideoOpen(false)}
              className="bg-[#356DFF] text-white px-6 py-3 rounded-xl font-semibold text-sm hover:bg-[#2558e8] transition-colors"
            >
              Close
            </button>
          </motion.div>
        </motion.div>
      )}
    </section>
  )
}
