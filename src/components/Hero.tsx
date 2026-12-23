import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, Zap } from 'lucide-react'

export default function Hero() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative min-h-[100svh] flex items-center overflow-hidden bg-white pt-24 pb-28 sm:pb-32"
    >
      {/* Full-bleed background video blended seamlessly into white */}
      <div className="absolute inset-0 pointer-events-none select-none overflow-hidden">
        <video
          src={`${import.meta.env.BASE_URL}hero-video.mp4`}
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="w-full h-full object-cover object-center"
        />

        {/* Soft left gradient so dark typography stays crisp over any frame */}
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(255,255,255,0.92) 0%, rgba(255,255,255,0.72) 38%, rgba(255,255,255,0.22) 68%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Mobile veil for reliable readability across smaller viewports */}
        <div className="absolute inset-0 bg-white/40 lg:hidden" />

        {/* Subtle top fade under the floating navbar */}
        <div
          className="absolute top-0 left-0 right-0 h-28"
          style={{
            background:
              'linear-gradient(180deg, rgba(255,255,255,0.7) 0%, rgba(255,255,255,0) 100%)',
          }}
        />

        {/* Smooth bottom fade into the off-white page surface behind the floating Stats card */}
        <div
          className="absolute bottom-0 left-0 right-0 h-40"
          style={{
            background:
              'linear-gradient(0deg, rgba(245,247,250,1) 0%, rgba(255,255,255,0.72) 48%, rgba(255,255,255,0) 100%)',
          }}
        />
      </div>

      {/* Content overlay */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-xl flex flex-col justify-center">
          {/* Label pill */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 bg-white/85 backdrop-blur-sm border border-[#356DFF]/25 text-[#356DFF] text-xs sm:text-sm font-semibold px-4 py-2 rounded-full mb-7 w-fit shadow-sm"
          >
            <Zap size={14} fill="currentColor" />
            Innovate • Learn • Build
          </motion.div>

          {/* Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 26 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="text-5xl sm:text-6xl xl:text-7xl font-black text-[#151515] leading-[0.98] tracking-tight mb-6"
          >
            Your First Step
            <br />
            Towards a
            <br />
            <span className="text-[#356DFF]">Smarter</span> Future.
          </motion.h1>

          {/* Description */}
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.32 }}
            className="text-[#475569] text-lg leading-relaxed mb-9 max-w-lg"
          >
            Learn new skills, build real-world projects and turn your ideas into
            innovation with Step1 Solutions.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.42 }}
            className="flex flex-wrap items-center gap-3.5"
          >
            <motion.button
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(53,109,255,0.38)' }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('programs')}
              className="flex items-center gap-2 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold px-7 py-4 rounded-2xl transition-colors duration-200 text-base shadow-lg shadow-[#356DFF]/25"
            >
              Explore Programs <ArrowRight size={18} />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('projects')}
              className="flex items-center gap-2 bg-white/85 backdrop-blur-sm hover:bg-white border border-black/10 text-[#151515] font-bold px-6 py-4 rounded-2xl transition-colors duration-200 text-base shadow-sm"
            >
              View Projects
            </motion.button>
          </motion.div>

          {/* Brand tagline */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.65 }}
            className="mt-9 text-xs text-[#64748B] font-semibold tracking-widest uppercase"
          >
            Every Great Journey Starts With Step 1.
          </motion.p>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9 }}
        onClick={() => scrollTo('stats')}
        aria-label="Scroll to highlights"
        className="hidden sm:flex flex-col items-center gap-1 absolute bottom-20 left-1/2 -translate-x-1/2 z-10 text-[#64748B] hover:text-[#356DFF] transition-colors"
      >
        <motion.span
          animate={{ y: [0, 5, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ChevronDown size={20} />
        </motion.span>
      </motion.button>
    </section>
  )
}
