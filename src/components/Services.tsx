import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Brain, GraduationCap, Wrench, ArrowRight, CheckCircle2 } from 'lucide-react'

const services = [
  {
    num: '01',
    icon: Code2,
    title: 'Software Development',
    short: 'Full-stack applications built with modern engineering practices.',
    detail:
      'We design and build production-ready web and mobile applications using Java, Spring Boot, React and Node.js. Every project follows clean architecture principles, code review practices and iterative delivery so students learn real engineering habits alongside delivery.',
    offerings: [
      'Full-Stack Web Applications',
      'REST API Design & Development',
      'Database Architecture (SQL & NoSQL)',
      'Code Review & Clean Code Practices',
    ],
  },
  {
    num: '02',
    icon: Brain,
    title: 'AI & Technology Solutions',
    short: 'Practical AI capabilities integrated into purpose-built apps.',
    detail:
      'We help students understand and apply AI tools and APIs — from integrating language models into products to building data-driven features. The focus is always on practical application rather than abstract theory.',
    offerings: [
      'LLM Integration & Prompt Engineering',
      'AI-Powered Feature Development',
      'Machine Learning Fundamentals',
      'Technology Consulting for Student Projects',
    ],
  },
  {
    num: '03',
    icon: GraduationCap,
    title: 'Training & Skill Development',
    short: 'Structured tracks taking learners from beginner to job-ready.',
    detail:
      'Our training programs combine video content, live sessions, weekly assignments and project milestones. Each learner gets personalised feedback and clear progress tracking so they always know where they stand and what comes next.',
    offerings: [
      'Java Programming Fundamentals to Advanced',
      'React & Modern Frontend Development',
      'DSA & Problem Solving',
      'Professional Developer Workflow (Git, Agile)',
    ],
  },
  {
    num: '04',
    icon: Wrench,
    title: 'Real-World Project Development',
    short: 'Ship genuine projects with tangible portfolio value.',
    detail:
      'Students are matched with real project tracks — building tools, platforms or apps that solve actual problems. Each project runs like a professional sprint, complete with requirements, design, development and presentation stages.',
    offerings: [
      'Project Track Matching',
      'Agile Sprint Collaboration',
      'Portfolio-Ready Deliverables',
      'Technical Presentation & Demo Skills',
    ],
  },
]

export default function Services() {
  const [activeIdx, setActiveIdx] = useState(0)
  const active = services[activeIdx]
  const ActiveIcon = active.icon

  return (
    <section id="services" className="py-24 bg-white/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Asymmetric split header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-14"
        >
          <div>
            <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
              What We Do
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight">
              Services Built for <span className="text-[#356DFF]">Real Impact.</span>
            </h2>
          </div>
          <p className="text-[#475569] text-base max-w-md leading-relaxed">
            Everything we offer is designed to produce tangible outcomes — not just knowledge, but demonstrable capability.
          </p>
        </motion.div>

        {/* 2-Column Interactive Showcase */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">

          {/* Left selector list */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {services.map((svc, i) => {
              const Icon = svc.icon
              const isActive = activeIdx === i
              return (
                <button
                  key={svc.num}
                  onClick={() => setActiveIdx(i)}
                  className={`w-full text-left rounded-2xl p-5 border transition-all duration-250 flex items-start gap-4 ${
                    isActive
                      ? 'bg-[#151515] border-[#151515] text-white shadow-xl shadow-[#151515]/12'
                      : 'bg-[#F5F7FA]/80 border-black/6 hover:bg-white hover:border-[#356DFF]/30 text-[#151515]'
                  }`}
                >
                  <div
                    className={`w-11 h-11 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                      isActive ? 'bg-[#356DFF] text-white' : 'bg-white text-[#356DFF] shadow-sm'
                    }`}
                  >
                    <Icon size={20} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className={`font-bold text-base ${isActive ? 'text-white' : 'text-[#151515]'}`}>
                        {svc.title}
                      </span>
                      <span
                        className={`text-xs font-black tracking-widest shrink-0 ${
                          isActive ? 'text-[#7DA2FF]' : 'text-[#64748B]'
                        }`}
                      >
                        {svc.num}
                      </span>
                    </div>
                    <p className={`text-sm leading-snug ${isActive ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                      {svc.short}
                    </p>
                  </div>
                </button>
              )
            })}
          </div>

          {/* Right live preview panel */}
          <div className="lg:col-span-7 lg:sticky lg:top-28">
            <div className="bg-[#151515] rounded-3xl p-8 sm:p-10 relative overflow-hidden min-h-[380px] flex flex-col justify-between">
              <div className="absolute -top-16 -right-16 w-72 h-72 bg-[#356DFF]/20 rounded-full blur-[80px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-cyan-400/10 rounded-full blur-[60px] pointer-events-none" />

              <AnimatePresence mode="wait">
                <motion.div
                  key={active.num}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="relative z-10 flex flex-col h-full justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-[#356DFF]/20 border border-[#356DFF]/30 flex items-center justify-center">
                        <ActiveIcon size={26} className="text-[#7DA2FF]" />
                      </div>
                      <span className="text-5xl font-black text-white/10 tracking-tight leading-none select-none">
                        {active.num}
                      </span>
                    </div>

                    <h3 className="text-2xl sm:text-3xl font-black text-white mb-4">
                      {active.title}
                    </h3>
                    <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mb-8">
                      {active.detail}
                    </p>

                    <div className="text-xs font-bold uppercase tracking-widest text-[#7DA2FF] mb-4">
                      What's Included
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-9">
                      {active.offerings.map(item => (
                        <div
                          key={item}
                          className="flex items-center gap-2.5 bg-white/[0.06] border border-white/10 rounded-xl px-4 py-3"
                        >
                          <CheckCircle2 size={16} className="text-[#356DFF] shrink-0" />
                          <span className="text-white/90 text-sm font-medium">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className="inline-flex items-center gap-2 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold text-sm px-6 py-3.5 rounded-2xl w-fit transition-colors"
                  >
                    Discuss This Service <ArrowRight size={16} />
                  </button>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
