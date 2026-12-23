import { useRef, useState } from 'react'
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ExternalLink, Code2, Layers, Brain, Database } from 'lucide-react'

const projects = [
  {
    title: 'DevTrack',
    description: 'A full-stack task management platform built by students using Spring Boot and React, featuring real-time updates and team collaboration tools.',
    tech: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    icon: Code2,
    color: '#356DFF',
    bg: '#356DFF15',
    category: 'Full-Stack',
  },
  {
    title: 'LearnPath AI',
    description: 'An AI-driven learning companion that generates personalised study plans and quizzes from uploaded course materials.',
    tech: ['React', 'Node.js', 'OpenAI API', 'MongoDB'],
    icon: Brain,
    color: '#8B5CF6',
    bg: '#8B5CF615',
    category: 'AI Application',
  },
  {
    title: 'PortfolioKit',
    description: 'A drag-and-drop portfolio builder designed for student developers to showcase projects with zero design experience needed.',
    tech: ['React', 'Tailwind CSS', 'Firebase', 'TypeScript'],
    icon: Layers,
    color: '#10B981',
    bg: '#10B98115',
    category: 'Frontend',
  },
  {
    title: 'DataBoard',
    description: 'A lightweight analytics dashboard connecting to REST APIs and displaying live data visualisations for small business owners.',
    tech: ['React', 'Chart.js', 'REST APIs', 'CSS Grid'],
    icon: Database,
    color: '#F59E0B',
    bg: '#F59E0B15',
    category: 'Dashboard',
  },
]

function ProjectCard({ project, index }: { project: typeof projects[0]; index: number }) {
  const ref = useRef<HTMLDivElement>(null)
  const [hovered, setHovered] = useState(false)
  const Icon = project.icon

  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, { stiffness: 200, damping: 20 })
  const sy = useSpring(y, { stiffness: 200, damping: 20 })
  const rotateX = useTransform(sy, [-0.5, 0.5], [6, -6])
  const rotateY = useTransform(sx, [-0.5, 0.5], [-6, 6])

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current!.getBoundingClientRect()
    x.set((e.clientX - rect.left) / rect.width - 0.5)
    y.set((e.clientY - rect.top) / rect.height - 0.5)
  }
  const handleLeave = () => {
    x.set(0)
    y.set(0)
    setHovered(false)
  }

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      onMouseMove={handleMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleLeave}
      style={{ rotateX, rotateY, transformPerspective: 800, transformStyle: 'preserve-3d' }}
      className="bg-white border border-black/8 rounded-3xl p-6 flex flex-col cursor-pointer group relative overflow-hidden"
    >
      {/* Hover overlay */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        className="absolute inset-0 rounded-3xl pointer-events-none"
        style={{ background: `radial-gradient(circle at 50% 50%, ${project.bg}, transparent 70%)` }}
      />

      {/* Category + Icon */}
      <div className="flex items-center justify-between mb-5 relative z-10">
        <span
          className="text-xs font-bold px-3 py-1 rounded-full"
          style={{ background: project.bg, color: project.color }}
        >
          {project.category}
        </span>
        <div
          className="w-10 h-10 rounded-2xl flex items-center justify-center"
          style={{ background: project.bg }}
        >
          <Icon size={18} style={{ color: project.color }} />
        </div>
      </div>

      {/* Content */}
      <h3 className="font-black text-xl text-[#151515] mb-3 relative z-10">{project.title}</h3>
      <p className="text-[#A8B4C8] text-sm leading-relaxed mb-5 flex-1 relative z-10">
        {project.description}
      </p>

      {/* Tech tags */}
      <div className="flex flex-wrap gap-2 mb-5 relative z-10">
        {project.tech.map(t => (
          <span
            key={t}
            className="text-[11px] font-semibold px-2.5 py-1 bg-[#F5F7FA] text-[#A8B4C8] rounded-lg"
          >
            {t}
          </span>
        ))}
      </div>

      {/* CTA */}
      <motion.button
        whileHover={{ gap: '10px' }}
        className="flex items-center gap-2 font-semibold text-sm relative z-10 w-fit"
        style={{ color: project.color }}
      >
        View Project <ExternalLink size={14} />
      </motion.button>
    </motion.div>
  )
}

export default function Projects() {
  return (
    <section id="projects" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">Our Work</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight max-w-xl">
              Projects Built
              <br />
              by <span className="text-[#356DFF]">Our Students.</span>
            </h2>
            <p className="text-[#A8B4C8] text-lg max-w-md leading-relaxed">
              Real applications, written and shipped by people who started learning with us. Hover to explore.
            </p>
          </div>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#A8B4C8] text-sm mt-12"
        >
          These projects are representative of student work. Full case studies available on request.
        </motion.p>
      </div>
    </section>
  )
}
