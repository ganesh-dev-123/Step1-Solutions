import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowUpRight,
  Code2,
  Layers,
  Brain,
  Database,
  X,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react'

interface Project {
  id: string
  title: string
  description: string
  overview: string
  highlights: string[]
  tech: string[]
  icon: typeof Code2
  color: string
  softBg: string
  gradient: string
  category: string
  preview: 'board' | 'ai' | 'builder' | 'chart'
}

const projects: Project[] = [
  {
    id: 'devtrack',
    title: 'DevTrack',
    description:
      'A full-stack task management platform built by students using Spring Boot and React, featuring real-time updates and team collaboration tools.',
    overview:
      'DevTrack was engineered across a full agile sprint cycle — covering database schema design, REST API authentication, Kanban state updates, and responsive team dashboards.',
    highlights: [
      'JWT-authenticated Spring Boot REST API',
      'Interactive Kanban columns & priority tagging',
      'Role-based project boards with PostgreSQL persistence',
    ],
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    icon: Code2,
    color: '#356DFF',
    softBg: 'bg-[#356DFF]/10',
    gradient: 'from-[#356DFF] via-[#2563EB] to-[#1D4ED8]',
    category: 'Full-Stack',
    preview: 'board',
  },
  {
    id: 'learnpath',
    title: 'LearnPath AI',
    description:
      'An AI-driven learning companion that generates personalised study plans and quizzes from uploaded course materials.',
    overview:
      'LearnPath AI combines structured prompt pipelines with a clean React reader interface, turning dense lecture notes into digestible weekly study milestones and instant practice checks.',
    highlights: [
      'Document-to-roadmap prompt orchestration',
      'Adaptive quiz generator with instant explanations',
      'Saved learning history backed by MongoDB',
    ],
    tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
    icon: Brain,
    color: '#7C3AED',
    softBg: 'bg-[#7C3AED]/10',
    gradient: 'from-[#7C3AED] via-[#6D28D9] to-[#4C1D95]',
    category: 'AI Application',
    preview: 'ai',
  },
  {
    id: 'portfoliokit',
    title: 'PortfolioKit',
    description:
      'A drag-and-drop portfolio builder designed for student developers to showcase projects with zero design experience needed.',
    overview:
      'PortfolioKit lets students assemble clean developer portfolios from modular hero, project, and contact blocks — complete with instant live preview and one-click theme toggles.',
    highlights: [
      'Reusable typed section blocks in TypeScript',
      'Responsive live preview across breakpoints',
      'Real-time saving & hosting via Firebase',
    ],
    tech: ['React', 'Tailwind CSS', 'Firebase', 'TypeScript'],
    icon: Layers,
    color: '#059669',
    softBg: 'bg-[#059669]/10',
    gradient: 'from-[#059669] via-[#047857] to-[#065F46]',
    category: 'Frontend',
    preview: 'builder',
  },
  {
    id: 'databoard',
    title: 'DataBoard',
    description:
      'A lightweight analytics dashboard connecting to REST APIs and displaying live data visualisations for small business owners.',
    overview:
      'DataBoard turns raw JSON sales and engagement feeds into readable KPI summaries, trend bars, and filterable reports built for fast decision-making on desktop and mobile.',
    highlights: [
      'Responsive KPI cards & live chart breakdowns',
      'Clean API adapter layer with loading states',
      'Accessible contrast and mobile-first grid layout',
    ],
    tech: ['React', 'Chart.js', 'REST APIs', 'CSS Grid'],
    icon: Database,
    color: '#D97706',
    softBg: 'bg-[#D97706]/10',
    gradient: 'from-[#D97706] via-[#B45309] to-[#92400E]',
    category: 'Dashboard',
    preview: 'chart',
  },
]

const categories = ['All', 'Full-Stack', 'AI Application', 'Frontend', 'Dashboard']

function ProjectPreview({ type }: { type: Project['preview'] }) {
  if (type === 'board') {
    return (
      <div className="grid grid-cols-3 gap-2.5 w-full">
        {[
          [80, 55, 70],
          [60, 85],
          [90, 45, 65],
        ].map((col, ci) => (
          <div key={ci} className="bg-white/15 backdrop-blur-sm rounded-xl p-2 space-y-1.5 border border-white/15">
            <div className="h-1.5 w-8 bg-white/50 rounded-full mb-2" />
            {col.map((w, ri) => (
              <div key={ri} className="bg-white/25 rounded-lg p-1.5">
                <div className="h-1.5 bg-white/80 rounded-full" style={{ width: `${w}%` }} />
              </div>
            ))}
          </div>
        ))}
      </div>
    )
  }

  if (type === 'ai') {
    return (
      <div className="w-full space-y-2.5">
        <div className="bg-white/15 border border-white/20 rounded-xl px-3 py-2 w-4/5 backdrop-blur-sm">
          <div className="h-1.5 w-3/4 bg-white/70 rounded-full mb-1.5" />
          <div className="h-1.5 w-1/2 bg-white/40 rounded-full" />
        </div>
        <div className="bg-white/25 border border-white/25 rounded-xl px-3 py-2.5 w-5/6 ml-auto backdrop-blur-sm">
          <div className="flex items-center gap-1.5 mb-1.5">
            <span className="w-2 h-2 rounded-full bg-white" />
            <div className="h-1.5 w-12 bg-white/90 rounded-full" />
          </div>
          <div className="h-1.5 w-full bg-white/60 rounded-full mb-1" />
          <div className="h-1.5 w-2/3 bg-white/60 rounded-full" />
        </div>
      </div>
    )
  }

  if (type === 'builder') {
    return (
      <div className="w-full bg-white/15 border border-white/20 rounded-xl p-3 backdrop-blur-sm space-y-2">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-white/70" />
          <span className="w-2 h-2 rounded-full bg-white/50" />
          <span className="w-2 h-2 rounded-full bg-white/30" />
        </div>
        <div className="grid grid-cols-5 gap-2">
          <div className="col-span-2 h-12 rounded-lg bg-white/30" />
          <div className="col-span-3 space-y-1.5 py-1">
            <div className="h-2 w-3/4 bg-white/80 rounded-full" />
            <div className="h-1.5 w-full bg-white/50 rounded-full" />
            <div className="h-1.5 w-2/3 bg-white/40 rounded-full" />
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="w-full bg-white/15 border border-white/20 rounded-xl p-3 backdrop-blur-sm">
      <div className="flex items-end justify-between gap-2 h-16 px-1">
        {[38, 62, 48, 86, 68, 95, 76].map((h, i) => (
          <div
            key={i}
            className="flex-1 rounded-t-md bg-white/75"
            style={{ height: `${h}%`, opacity: 0.45 + i * 0.08 }}
          />
        ))}
      </div>
      <div className="mt-2 h-1 w-full bg-white/25 rounded-full" />
    </div>
  )
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [activeProject, setActiveProject] = useState<Project | null>(null)

  const filtered =
    selectedCategory === 'All'
      ? projects
      : projects.filter(p => p.category === selectedCategory)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  return (
    <section id="projects" className="py-24 bg-white/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header + Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-12"
        >
          <div className="max-w-xl">
            <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Our Work
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight mb-3">
              Projects Built by <span className="text-[#356DFF]">Our Students.</span>
            </h2>
            <p className="text-[#475569] text-base leading-relaxed">
              Real applications written and shipped by learners who started with Step1.
            </p>
          </div>

          {/* Filter pills */}
          <div className="flex flex-wrap gap-2">
            {categories.map(cat => {
              const active = selectedCategory === cat
              return (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                    active
                      ? 'bg-[#151515] text-white shadow-sm'
                      : 'bg-[#F5F7FA] text-[#475569] hover:bg-[#E2E8F0] hover:text-[#151515]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </motion.div>

        {/* Project Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {filtered.map(project => {
              const Icon = project.icon
              return (
                <motion.article
                  layout
                  key={project.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  onClick={() => setActiveProject(project)}
                  className="group bg-white border border-black/8 rounded-3xl overflow-hidden flex flex-col cursor-pointer hover:shadow-xl hover:shadow-slate-200/70 hover:-translate-y-1 transition-all duration-300"
                >
                  {/* Visual Preview Banner */}
                  <div className={`relative bg-gradient-to-br ${project.gradient} p-6 sm:p-7 h-44 flex items-center justify-center overflow-hidden`}>
                    <div className="absolute top-3 left-4 inline-flex items-center gap-1.5 bg-white/20 backdrop-blur-md text-white text-[11px] font-bold px-3 py-1 rounded-full border border-white/25">
                      <Icon size={12} />
                      {project.category}
                    </div>
                    <div className="w-full max-w-[260px] pt-5 transition-transform duration-300 group-hover:scale-[1.04]">
                      <ProjectPreview type={project.preview} />
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 sm:p-7 flex flex-col flex-1">
                    <div className="flex items-start justify-between gap-4 mb-2">
                      <h3 className="font-black text-2xl text-[#151515]">{project.title}</h3>
                      <span
                        className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                        style={{ backgroundColor: `${project.color}14`, color: project.color }}
                      >
                        <ArrowUpRight size={18} />
                      </span>
                    </div>

                    <p className="text-[#475569] text-sm leading-relaxed mb-5 flex-1">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-1.5 mb-5">
                      {project.tech.map(t => (
                        <span
                          key={t}
                          className="text-[11px] font-semibold px-2.5 py-1 bg-[#F5F7FA] text-[#334155] border border-black/5 rounded-lg"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={e => {
                        e.stopPropagation()
                        setActiveProject(project)
                      }}
                      className="inline-flex items-center gap-1.5 font-bold text-sm w-fit hover:underline"
                      style={{ color: project.color }}
                    >
                      View Case Study <ArrowRight size={14} />
                    </button>
                  </div>
                </motion.article>
              )
            })}
          </AnimatePresence>
        </div>

        <p className="text-center text-[#64748B] text-sm mt-10">
          Representative student projects. Click any card to inspect architecture and outcomes.
        </p>
      </div>

      {/* Case Study Modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 bg-[#0F172A]/65 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 16 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 16 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              onClick={e => e.stopPropagation()}
              className="bg-white rounded-3xl max-w-xl w-full overflow-hidden shadow-2xl"
            >
              <div className={`relative bg-gradient-to-br ${activeProject.gradient} p-7 sm:p-8 flex items-center justify-between`}>
                <div>
                  <span className="inline-block bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full mb-3">
                    {activeProject.category}
                  </span>
                  <h3 className="text-3xl font-black text-white">{activeProject.title}</h3>
                </div>
                <button
                  onClick={() => setActiveProject(null)}
                  aria-label="Close modal"
                  className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center transition-colors"
                >
                  <X size={20} />
                </button>
              </div>

              <div className="p-7 sm:p-8">
                <p className="text-[#334155] text-sm sm:text-base leading-relaxed mb-6">
                  {activeProject.overview}
                </p>

                <div className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-3">
                  Key Highlights
                </div>
                <ul className="space-y-2.5 mb-6">
                  {activeProject.highlights.map(item => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-[#151515] font-medium">
                      <CheckCircle2 size={17} style={{ color: activeProject.color }} className="shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <div className="text-xs font-bold uppercase tracking-widest text-[#64748B] mb-2.5">
                  Tech Stack
                </div>
                <div className="flex flex-wrap gap-2 mb-7">
                  {activeProject.tech.map(t => (
                    <span
                      key={t}
                      className="text-xs font-semibold px-3 py-1.5 bg-[#F5F7FA] text-[#334155] border border-black/6 rounded-lg"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center justify-end gap-3">
                  <button
                    onClick={() => setActiveProject(null)}
                    className="px-5 py-3 rounded-xl text-sm font-semibold text-[#475569] hover:bg-[#F5F7FA] transition-colors"
                  >
                    Close
                  </button>
                  <button
                    onClick={() => {
                      setActiveProject(null)
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                    }}
                    className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white transition-opacity hover:opacity-90"
                    style={{ backgroundColor: activeProject.color }}
                  >
                    Build Something Like This <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}
