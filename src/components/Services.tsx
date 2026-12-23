import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Code2, Brain, GraduationCap, Wrench, ChevronDown, ArrowRight } from 'lucide-react'

const services = [
  {
    num: '01',
    icon: Code2,
    title: 'Software Development',
    short: 'From concept to deployment — full-stack applications built with modern practices.',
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
    short: 'Integrating modern AI capabilities into practical, purpose-built applications.',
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
    short: 'Structured programs designed to take learners from beginner to job-ready.',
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
    short: 'Work on genuine projects with tangible outcomes and portfolio value.',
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
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  const toggle = (i: number) => setOpenIdx(prev => (prev === i ? null : i))

  return (
    <section id="services" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">What We Do</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight max-w-xl">
              Services Built
              <br />
              for <span className="text-[#356DFF]">Real Impact.</span>
            </h2>
            <p className="text-[#A8B4C8] text-lg max-w-md leading-relaxed">
              Everything we offer is designed to produce tangible outcomes — not just knowledge, but demonstrable capability.
            </p>
          </div>
        </motion.div>

        {/* Accordion services */}
        <div className="space-y-3">
          {services.map((svc, i) => {
            const Icon = svc.icon
            const isOpen = openIdx === i
            return (
              <motion.div
                key={svc.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                  isOpen
                    ? 'bg-[#151515] border-[#356DFF]/40 shadow-xl shadow-[#356DFF]/10'
                    : 'bg-white border-black/8 hover:border-[#356DFF]/30'
                }`}
              >
                <button
                  onClick={() => toggle(i)}
                  className="w-full flex items-center gap-5 px-6 sm:px-8 py-6 text-left"
                  aria-expanded={isOpen}
                >
                  {/* Number */}
                  <span className={`text-sm font-black tracking-widest shrink-0 ${isOpen ? 'text-[#356DFF]' : 'text-[#A8B4C8]'}`}>
                    {svc.num}
                  </span>

                  {/* Icon */}
                  <span className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
                    isOpen ? 'bg-[#356DFF]/20' : 'bg-[#F5F7FA]'
                  }`}>
                    <Icon size={18} className={isOpen ? 'text-[#356DFF]' : 'text-[#151515]'} />
                  </span>

                  {/* Title + short description */}
                  <div className="flex-1 min-w-0">
                    <div className={`font-bold text-lg ${isOpen ? 'text-white' : 'text-[#151515]'}`}>
                      {svc.title}
                    </div>
                    <div className={`text-sm mt-0.5 ${isOpen ? 'text-[#A8B4C8]' : 'text-[#A8B4C8]'}`}>
                      {svc.short}
                    </div>
                  </div>

                  {/* Chevron */}
                  <motion.span
                    animate={{ rotate: isOpen ? 180 : 0 }}
                    transition={{ duration: 0.3 }}
                    className={`shrink-0 ${isOpen ? 'text-[#356DFF]' : 'text-[#A8B4C8]'}`}
                  >
                    <ChevronDown size={20} />
                  </motion.span>
                </button>

                {/* Expandable content */}
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 sm:px-8 pb-8 grid grid-cols-1 lg:grid-cols-2 gap-8">
                        <div>
                          <p className="text-[#A8B4C8] leading-relaxed text-sm mb-6">{svc.detail}</p>
                          <button
                            className="flex items-center gap-2 text-[#356DFF] font-semibold text-sm hover:gap-3 transition-all duration-200"
                            onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                          >
                            Learn More <ArrowRight size={15} />
                          </button>
                        </div>
                        <div>
                          <div className="text-white font-semibold text-sm mb-4">What's Included</div>
                          <ul className="space-y-2">
                            {svc.offerings.map(o => (
                              <li key={o} className="flex items-center gap-3">
                                <span className="w-1.5 h-1.5 bg-[#356DFF] rounded-full shrink-0" />
                                <span className="text-[#A8B4C8] text-sm">{o}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
