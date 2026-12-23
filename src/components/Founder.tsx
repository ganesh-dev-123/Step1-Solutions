import { motion } from 'framer-motion'
import {
  ArrowRight,
  Code2,
  Layers,
  Wrench,
  Globe,
  AppWindow,
  Database,
  Cpu,
  Workflow,
  Sparkles,
} from 'lucide-react'

const specializations = [
  { label: 'Full-Stack Web Development', icon: Code2 },
  { label: 'Frontend & Backend Development', icon: Layers },
  { label: 'Custom Software Solutions', icon: Wrench },
  { label: 'Service-Based Digital Solutions', icon: Globe },
  { label: 'Product-Based Application Development', icon: AppWindow },
  { label: 'Database Design & Management', icon: Database },
  { label: 'IoT & Smart Technology Solutions', icon: Cpu },
  { label: 'Business Automation & Digital Transformation', icon: Workflow },
]

export default function Founder() {
  return (
    <section id="founder" className="py-24 bg-[#151515] text-white overflow-hidden relative">
      {/* Ambient studio lighting */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-[#356DFF]/15 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute -bottom-24 right-0 w-[440px] h-[440px] bg-cyan-400/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">

          {/* LEFT: Founder Portrait Stage */}
          <motion.div
            initial={{ opacity: 0, x: -28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto max-w-md rounded-3xl overflow-hidden bg-gradient-to-b from-[#1E293B]/90 via-[#192338] to-[#0F172A] border border-white/12 shadow-[0_24px_80px_rgba(0,0,0,0.45)] pt-8 px-4 sm:px-6">
              {/* Soft backlight behind portrait */}
              <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#356DFF]/25 rounded-full blur-[75px] pointer-events-none" />
              <div className="absolute inset-x-0 bottom-0 h-28 bg-gradient-to-t from-[#0B1120] via-[#0B1120]/60 to-transparent pointer-events-none z-10" />

              <img
                src={`${import.meta.env.BASE_URL}founder.png`}
                alt="Uthay Kumar, Founder of Step1 Solutions"
                className="relative z-[5] w-full aspect-[4/4.2] object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.45)]"
              />

              {/* Floating Identity Badge */}
              <div className="absolute bottom-5 left-5 right-5 z-20 bg-white/10 backdrop-blur-xl border border-white/15 rounded-2xl px-5 py-4 flex items-center justify-between gap-3">
                <div>
                  <div className="text-white font-black text-lg leading-tight">
                    Uthay Kumar
                  </div>
                  <div className="text-[#93C5FD] text-xs font-semibold tracking-wide mt-0.5">
                    Founder – Step1 Solutions
                  </div>
                </div>
                <div className="bg-white/95 rounded-xl px-2 py-1.5 flex items-center justify-center shrink-0 shadow-lg shadow-black/20">
                  <img
                    src={`${import.meta.env.BASE_URL}s1-logo.png`}
                    alt="Step1 Solutions"
                    className="h-6 w-auto object-contain"
                  />
                </div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Founder Bio & Specializations */}
          <motion.div
            initial={{ opacity: 0, x: 28 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <span className="inline-flex items-center gap-2 bg-[#356DFF]/18 border border-[#356DFF]/35 text-[#93C5FD] text-xs font-bold uppercase tracking-[0.18em] px-4 py-2 rounded-full mb-6">
              <Sparkles size={13} />
              Meet The Founder
            </span>

            <h2 className="text-4xl sm:text-5xl font-black text-white leading-[1.06] tracking-tight mb-2">
              Uthay Kumar
            </h2>
            <p className="text-[#7DA2FF] font-bold text-base sm:text-lg mb-6">
              Founder – Step1 Solutions
            </p>

            <p className="text-white text-xl sm:text-2xl font-bold leading-snug mb-3">
              Turning ideas into impactful digital solutions.
            </p>
            <p className="text-[#CBD5E1] text-base leading-relaxed mb-8 max-w-2xl">
              Passionate about technology, innovation, and building solutions that solve real-world problems.
            </p>

            {/* Specializations */}
            <div className="mb-8">
              <div className="text-xs font-bold uppercase tracking-[0.18em] text-[#94A3B8] mb-4">
                Specializing in
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {specializations.map(item => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 bg-white/[0.06] border border-white/10 hover:border-[#356DFF]/45 rounded-2xl px-4 py-3.5 transition-colors duration-200"
                    >
                      <div className="w-9 h-9 rounded-xl bg-[#356DFF]/20 flex items-center justify-center shrink-0">
                        <Icon size={17} className="text-[#7DA2FF]" />
                      </div>
                      <span className="text-[#F1F5F9] text-sm font-medium leading-snug">
                        {item.label}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            {/* Closing Statement */}
            <div className="border-l-4 border-[#356DFF] pl-5 py-1 mb-8">
              <p className="text-white font-bold text-base sm:text-lg leading-relaxed mb-1.5">
                From concept to creation, we transform ideas into technology-driven solutions.
              </p>
              <p className="text-[#94A3B8] text-sm italic">
                Step1 Solutions – Your First Step Towards Digital Innovation.
              </p>
            </div>

            <button
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="inline-flex items-center gap-2 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold text-sm px-7 py-4 rounded-2xl transition-colors duration-200 shadow-lg shadow-[#356DFF]/25"
            >
              Connect With Us <ArrowRight size={16} />
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
