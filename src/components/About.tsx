import { motion } from 'framer-motion'
import { Target, Eye, Compass, CheckCircle2 } from 'lucide-react'

const pillars = [
  {
    icon: Target,
    title: 'Our Mission',
    text: 'To equip students and aspiring developers with practical technology skills, real-world project experience and the confidence to solve meaningful problems.',
  },
  {
    icon: Eye,
    title: 'Our Vision',
    text: 'A generation of innovators who don\'t just consume technology — they create it. We envision every learner graduating with a portfolio of real products they built.',
  },
  {
    icon: Compass,
    title: 'Our Purpose',
    text: 'Bridge the gap between classroom theory and industry reality. Every program, every project and every interaction is designed to get you one step closer to working as a true professional.',
  },
]

const reasons = [
  'Hands-on project-based learning from day one',
  'Mentorship from active industry practitioners',
  'Modern tech stack — Java, React, AI and more',
  'Small cohort sizes for personalised attention',
  'Community of like-minded builders and learners',
  'Portfolio-ready projects you actually own',
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function About() {
  return (
    <section id="about" className="py-28 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-20"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">About Us</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight max-w-xl">
              Built for the Next
              <br />
              <span className="text-[#356DFF]">Generation</span> of Builders.
            </h2>
            <p className="text-[#A8B4C8] text-lg max-w-md leading-relaxed">
              Step1 Solutions is a technology-focused learning and development organisation helping
              students transform curiosity into capability.
            </p>
          </div>
        </motion.div>

        {/* Mission / Vision / Purpose cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-20"
        >
          {pillars.map((pillar, i) => {
            const Icon = pillar.icon
            return (
              <motion.div
                key={pillar.title}
                variants={item}
                className={`relative rounded-3xl p-8 overflow-hidden ${
                  i === 1 ? 'bg-[#151515] text-white' : 'bg-white border border-black/8'
                }`}
              >
                {i === 1 && (
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#356DFF]/15 rounded-full blur-[40px]" />
                )}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 ${
                  i === 1 ? 'bg-[#356DFF]/20' : 'bg-[#356DFF]/10'
                }`}>
                  <Icon size={22} className="text-[#356DFF]" />
                </div>
                <h3 className={`font-bold text-xl mb-3 ${i === 1 ? 'text-white' : 'text-[#151515]'}`}>
                  {pillar.title}
                </h3>
                <p className={`text-sm leading-relaxed ${i === 1 ? 'text-[#A8B4C8]' : 'text-[#A8B4C8]'}`}>
                  {pillar.text}
                </p>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Why Choose Us */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7 }}
          >
            <span className="text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4 block">Why Choose Us</span>
            <h3 className="text-4xl font-black text-[#151515] leading-tight mb-6">
              We Don't Teach Theory.
              <br />
              We <span className="text-[#356DFF]">Build Together.</span>
            </h3>
            <p className="text-[#A8B4C8] leading-relaxed mb-8">
              Our approach is simple: give every learner real problems to solve, real tools to use
              and a real team to learn with. No fluff, no outdated slides — just skills that hold
              up in the real world.
            </p>
            <ul className="space-y-3">
              {reasons.map((reason) => (
                <li key={reason} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-[#356DFF] mt-0.5 shrink-0" />
                  <span className="text-[#151515] text-sm font-medium">{reason}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="relative"
          >
            {/* Decorative stat cards */}
            <div className="relative bg-[#151515] rounded-3xl p-8 overflow-hidden">
              <div className="absolute top-0 right-0 w-60 h-60 bg-[#356DFF]/10 rounded-full blur-[60px]" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#356DFF]/8 rounded-full blur-[40px]" />

              <div className="relative z-10">
                <div className="text-7xl font-black text-[#356DFF] mb-2 leading-none">S1</div>
                <div className="text-white font-bold text-xl mb-4">Step1 Solutions</div>
                <div className="text-[#A8B4C8] text-sm leading-relaxed mb-8">
                  Where every learner takes their first real step into the technology industry —
                  equipped with skills, projects and purpose.
                </div>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: 'Founded', value: '2024' },
                    { label: 'Focus', value: 'EdTech' },
                    { label: 'Stack', value: 'Modern' },
                    { label: 'Approach', value: 'Practical' },
                  ].map(card => (
                    <div key={card.label} className="bg-white/5 border border-white/10 rounded-2xl p-4">
                      <div className="text-[#356DFF] text-xs font-semibold uppercase tracking-wide mb-1">{card.label}</div>
                      <div className="text-white font-bold text-lg">{card.value}</div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
