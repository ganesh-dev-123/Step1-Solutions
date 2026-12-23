import { motion } from 'framer-motion'
import { Target, Eye, Compass, ArrowUpRight } from 'lucide-react'

const highlights = [
  { label: 'Founded', value: '2024' },
  { label: 'Focus', value: 'EdTech' },
  { label: 'Stack', value: 'Modern' },
  { label: 'Approach', value: 'Practical' },
]

export default function About() {
  return (
    <section id="about" className="py-24 bg-[#F5F7FA]/68 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Compact centered-to-left intro header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
            About Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight mb-4">
            Built for the Next <span className="text-[#356DFF]">Generation</span> of Builders.
          </h2>
          <p className="text-[#475569] text-base sm:text-lg leading-relaxed">
            Step1 Solutions is a technology-focused learning and development organisation helping
            students transform curiosity into real-world engineering capability.
          </p>
        </motion.div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">

          {/* Left Hero Bento Card: Brand Identity */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 bg-[#151515] rounded-3xl p-8 sm:p-10 relative overflow-hidden flex flex-col justify-between min-h-[380px]"
          >
            <div className="absolute -top-12 -right-12 w-64 h-64 bg-[#356DFF]/20 rounded-full blur-[70px] pointer-events-none" />
            <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-cyan-400/10 rounded-full blur-[50px] pointer-events-none" />

            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/8 border border-white/12 text-xs font-semibold text-[#A8B4C8] mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#356DFF]" />
                Who We Are
              </div>
              <img
                src={`${import.meta.env.BASE_URL}s1-logo.png`}
                alt="Step1 Solutions"
                className="h-16 sm:h-20 w-auto object-contain mb-3 drop-shadow-[0_6px_18px_rgba(53,109,255,0.28)]"
              />
              <h3 className="text-white font-extrabold text-2xl mb-3">Step1 Solutions</h3>
              <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed max-w-sm">
                Where every learner takes their first real step into the technology industry —
                equipped with skills, portfolio projects, and purpose.
              </p>
            </div>

            <div className="relative z-10 grid grid-cols-2 gap-3 mt-8">
              {highlights.map(item => (
                <div
                  key={item.label}
                  className="bg-white/[0.06] border border-white/10 rounded-2xl p-4"
                >
                  <div className="text-[#7DA2FF] text-[11px] font-bold uppercase tracking-wider mb-1">
                    {item.label}
                  </div>
                  <div className="text-white font-extrabold text-lg">{item.value}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Bento Stack: Mission + Vision / Purpose */}
          <div className="lg:col-span-7 flex flex-col gap-5">

            {/* Mission wide card */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.6, delay: 0.08 }}
              className="bg-white rounded-3xl border border-black/8 p-8 sm:p-9 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="w-12 h-12 rounded-2xl bg-[#356DFF]/10 flex items-center justify-center shrink-0">
                  <Target size={22} className="text-[#356DFF]" />
                </div>
                <span className="text-xs font-bold uppercase tracking-widest text-[#64748B]">01</span>
              </div>
              <h3 className="text-2xl font-black text-[#151515] mb-3">Our Mission</h3>
              <p className="text-[#475569] text-sm sm:text-base leading-relaxed">
                To equip students and aspiring developers with practical technology skills,
                real-world project experience, and the confidence to solve meaningful problems.
              </p>
            </motion.div>

            {/* Bottom 2-column row: Vision & Purpose */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 flex-1">
              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.14 }}
                className="bg-[#356DFF] text-white rounded-3xl p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden"
              >
                <div className="absolute -bottom-8 -right-8 w-36 h-36 bg-white/15 rounded-full blur-2xl pointer-events-none" />
                <div className="flex items-start justify-between mb-6 relative z-10">
                  <div className="w-11 h-11 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Eye size={20} className="text-white" />
                  </div>
                  <ArrowUpRight size={18} className="text-white/70" />
                </div>
                <div className="relative z-10">
                  <h3 className="text-xl font-black mb-2.5">Our Vision</h3>
                  <p className="text-white/90 text-sm leading-relaxed">
                    A generation of innovators who don't just consume technology — they create it
                    and graduate with real products they built.
                  </p>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="bg-white rounded-3xl border border-black/8 p-7 sm:p-8 flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-2xl bg-[#356DFF]/10 flex items-center justify-center">
                    <Compass size={20} className="text-[#356DFF]" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-[#64748B]">03</span>
                </div>
                <div>
                  <h3 className="text-xl font-black text-[#151515] mb-2.5">Our Purpose</h3>
                  <p className="text-[#475569] text-sm leading-relaxed">
                    Bridge the gap between classroom theory and industry reality so every learner
                    moves closer to working as a true professional.
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
