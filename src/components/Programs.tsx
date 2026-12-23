import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Clock,
  Code2,
  ArrowRight,
  BookOpen,
  Layers,
  Target,
  Check,
  ChevronDown,
} from 'lucide-react'

const programs = [
  {
    id: 'java',
    track: 'Foundation',
    step: 'Step 01',
    title: 'Java Developer Bootcamp',
    description:
      'A complete journey from programming basics through object-oriented design to building real backend services. No prior experience required.',
    skills: ['Java Core', 'OOP', 'Collections', 'Spring Boot Intro', 'Git & GitHub'],
    objectives: [
      'Write clean, maintainable Java code',
      'Design and build a REST API',
      'Deploy a working backend service',
      'Contribute confidently to a team codebase',
    ],
    duration: 'Cohort-based — confirmed on enrollment',
    projectTag: 'Build a full CRUD application by program end',
    icon: Code2,
    featured: false,
  },
  {
    id: 'react',
    track: 'Intermediate',
    step: 'Step 02',
    title: 'React & Frontend Engineering',
    description:
      'Go from static pages to fully interactive, component-driven interfaces. Learn the patterns used in modern product teams.',
    skills: ['HTML/CSS Mastery', 'JavaScript ES6+', 'React', 'State Management', 'API Integration'],
    objectives: [
      'Build multi-page React applications',
      'Manage application state effectively',
      'Integrate REST APIs and handle async data',
      'Write accessible, responsive interfaces',
    ],
    duration: 'Cohort-based — confirmed on enrollment',
    projectTag: 'Ship a live React web app to your portfolio',
    icon: Layers,
    featured: true,
  },
  {
    id: 'ai',
    track: 'Specialisation',
    step: 'Step 03',
    title: 'AI Tools for Developers',
    description:
      'Practical AI integration for software developers — learn to use, embed and reason about AI tools in real products.',
    skills: ['Prompt Engineering', 'LLM API Integration', 'AI-Assisted Coding', 'Ethics & Limitations'],
    objectives: [
      'Integrate AI APIs into web applications',
      'Write effective prompts for real tasks',
      'Understand model capabilities and limits',
      'Build a simple AI-powered product feature',
    ],
    duration: 'Cohort-based — confirmed on enrollment',
    projectTag: 'Create an AI-powered feature inside a real app',
    icon: BookOpen,
    featured: false,
  },
]

const tracks = ['All', 'Foundation', 'Intermediate', 'Specialisation'] as const

export default function Programs() {
  const [selectedTrack, setSelectedTrack] = useState<(typeof tracks)[number]>('All')
  const [expandedId, setExpandedId] = useState<string | null>('react')

  const visible = selectedTrack === 'All'
    ? programs
    : programs.filter(p => p.track === selectedTrack)

  return (
    <section id="programs" className="py-24 bg-[#F5F7FA]/68 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Centered header with track switcher */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-12"
        >
          <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
            Programs
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight mb-4">
            Learn Skills That <span className="text-[#356DFF]">Actually Land Jobs.</span>
          </h2>
          <p className="text-[#475569] text-base sm:text-lg leading-relaxed mb-8">
            Follow our structured learning roadmap from fundamentals to AI-ready product engineering.
          </p>

          {/* Track filter pills */}
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 bg-white p-1.5 rounded-2xl border border-black/8 shadow-sm">
            {tracks.map(track => {
              const active = selectedTrack === track
              return (
                <button
                  key={track}
                  onClick={() => setSelectedTrack(track)}
                  className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors ${
                    active ? 'text-white' : 'text-[#475569] hover:text-[#151515]'
                  }`}
                >
                  {active && (
                    <motion.span
                      layoutId="program-track-pill"
                      className="absolute inset-0 bg-[#356DFF] rounded-xl"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                    />
                  )}
                  <span className="relative z-10">{track}</span>
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Roadmap Cards */}
        <div
          className={`grid gap-6 ${
            visible.length === 1
              ? 'grid-cols-1 max-w-xl mx-auto'
              : visible.length === 2
              ? 'grid-cols-1 lg:grid-cols-2 max-w-4xl mx-auto'
              : 'grid-cols-1 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visible.map(prog => {
              const Icon = prog.icon
              const isExpanded = expandedId === prog.id
              return (
                <motion.div
                  layout
                  key={prog.id}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                  className={`relative rounded-3xl p-7 sm:p-8 flex flex-col overflow-hidden ${
                    prog.featured
                      ? 'bg-[#151515] text-white shadow-2xl shadow-[#151515]/15'
                      : 'bg-white border border-black/8 text-[#151515] shadow-sm'
                  }`}
                >
                  {prog.featured && (
                    <div className="absolute -top-10 -right-10 w-56 h-56 bg-[#356DFF]/20 rounded-full blur-[60px] pointer-events-none" />
                  )}

                  {/* Top Row: Step + Track badge */}
                  <div className="relative z-10 flex items-center justify-between gap-3 mb-6">
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold ${
                        prog.featured
                          ? 'bg-[#356DFF]/20 text-[#7DA2FF]'
                          : 'bg-[#356DFF]/10 text-[#356DFF]'
                      }`}
                    >
                      {prog.track}
                    </span>
                    <span
                      className={`text-xs font-bold uppercase tracking-widest ${
                        prog.featured ? 'text-[#94A3B8]' : 'text-[#64748B]'
                      }`}
                    >
                      {prog.step}
                    </span>
                  </div>

                  {/* Icon + Title */}
                  <div className="relative z-10 flex items-center gap-4 mb-4">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                        prog.featured ? 'bg-[#356DFF]/20' : 'bg-[#356DFF]/10'
                      }`}
                    >
                      <Icon size={22} className={prog.featured ? 'text-[#7DA2FF]' : 'text-[#356DFF]'} />
                    </div>
                    <h3 className={`font-black text-xl leading-snug ${prog.featured ? 'text-white' : 'text-[#151515]'}`}>
                      {prog.title}
                    </h3>
                  </div>

                  <p className={`relative z-10 text-sm leading-relaxed mb-6 ${prog.featured ? 'text-[#CBD5E1]' : 'text-[#475569]'}`}>
                    {prog.description}
                  </p>

                  {/* Skills */}
                  <div className="relative z-10 mb-5">
                    <div className={`text-[11px] font-bold uppercase tracking-widest mb-2.5 ${prog.featured ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                      Skills Covered
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {prog.skills.map(skill => (
                        <span
                          key={skill}
                          className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                            prog.featured
                              ? 'bg-white/10 text-white/90'
                              : 'bg-[#F5F7FA] text-[#334155] border border-black/5'
                          }`}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Expandable Learning Objectives */}
                  <div className="relative z-10 mb-5">
                    <button
                      onClick={() => setExpandedId(isExpanded ? null : prog.id)}
                      className={`w-full flex items-center justify-between text-xs font-bold uppercase tracking-wider py-2.5 border-t border-b transition-colors ${
                        prog.featured
                          ? 'border-white/10 text-[#7DA2FF] hover:text-white'
                          : 'border-black/8 text-[#356DFF] hover:text-[#151515]'
                      }`}
                    >
                      Learning Objectives
                      <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`}
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isExpanded && (
                        <motion.ul
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden pt-3 space-y-2"
                        >
                          {prog.objectives.map(obj => (
                            <li key={obj} className="flex items-start gap-2.5 text-xs">
                              <Check size={14} className="text-[#356DFF] shrink-0 mt-0.5" />
                              <span className={prog.featured ? 'text-[#E2E8F0]' : 'text-[#334155]'}>
                                {obj}
                              </span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Project Outcome */}
                  <div
                    className={`relative z-10 flex items-center gap-2.5 text-xs font-semibold px-3.5 py-2.5 rounded-xl mb-5 ${
                      prog.featured
                        ? 'bg-[#356DFF]/18 text-[#C7D7FF]'
                        : 'bg-[#356DFF]/8 text-[#1E40AF]'
                    }`}
                  >
                    <Target size={14} className="shrink-0 text-[#356DFF]" />
                    <span>{prog.projectTag}</span>
                  </div>

                  {/* Duration */}
                  <div className={`relative z-10 flex items-center gap-2 text-xs mb-6 mt-auto ${prog.featured ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                    <Clock size={13} className="shrink-0" />
                    <span>{prog.duration}</span>
                  </div>

                  {/* CTA */}
                  <button
                    onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                    className={`relative z-10 w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-colors duration-200 ${
                      prog.featured
                        ? 'bg-[#356DFF] text-white hover:bg-[#2558e8]'
                        : 'bg-[#151515] text-white hover:bg-[#356DFF]'
                    }`}
                  >
                    Apply Now <ArrowRight size={15} />
                  </button>
                </motion.div>
              )
            })}
          </AnimatePresence>
        </div>

        <p className="text-center text-[#64748B] text-sm mt-10">
          Program schedules and cohort openings are announced regularly. Contact us to stay informed.
        </p>
      </div>
    </section>
  )
}
