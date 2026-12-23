import { motion } from 'framer-motion'
import { Clock, Code2, ArrowRight, BookOpen, Layers } from 'lucide-react'

const programs = [
  {
    badge: 'Foundation',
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
    duration: 'Cohort-based — duration confirmed on enrollment',
    projectTag: 'Build a full CRUD application by program end',
    icon: Code2,
    dark: false,
  },
  {
    badge: 'Intermediate',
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
    duration: 'Cohort-based — duration confirmed on enrollment',
    projectTag: 'Ship a live React web app to your portfolio',
    icon: Layers,
    dark: true,
  },
  {
    badge: 'Specialisation',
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
    duration: 'Cohort-based — duration confirmed on enrollment',
    projectTag: 'Create an AI-powered feature inside a real app',
    icon: BookOpen,
    dark: false,
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}
const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function Programs() {
  return (
    <section id="programs" className="py-28 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">Programs</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight max-w-xl">
              Learn Skills That
              <br />
              <span className="text-[#356DFF]">Actually Land Jobs.</span>
            </h2>
            <p className="text-[#A8B4C8] text-lg max-w-md leading-relaxed">
              Each program is structured around skills employers ask for and projects that prove you have them.
            </p>
          </div>
        </motion.div>

        {/* Program cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 lg:grid-cols-3 gap-6"
        >
          {programs.map((prog) => {
            const Icon = prog.icon
            return (
              <motion.div
                key={prog.title}
                variants={item}
                className={`relative rounded-3xl p-8 flex flex-col overflow-hidden group ${
                  prog.dark
                    ? 'bg-[#151515] text-white'
                    : 'bg-white border border-black/8 text-[#151515]'
                }`}
              >
                {prog.dark && (
                  <div className="absolute top-0 right-0 w-56 h-56 bg-[#356DFF]/12 rounded-full blur-[60px]" />
                )}

                {/* Badge */}
                <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold mb-6 w-fit ${
                  prog.dark
                    ? 'bg-[#356DFF]/20 text-[#356DFF]'
                    : 'bg-[#356DFF]/10 text-[#356DFF]'
                }`}>
                  {prog.badge}
                </span>

                {/* Icon */}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-5 ${
                  prog.dark ? 'bg-[#356DFF]/20' : 'bg-[#356DFF]/10'
                }`}>
                  <Icon size={22} className="text-[#356DFF]" />
                </div>

                <h3 className={`font-black text-xl mb-3 ${prog.dark ? 'text-white' : 'text-[#151515]'}`}>
                  {prog.title}
                </h3>
                <p className="text-[#A8B4C8] text-sm leading-relaxed mb-6 flex-1">
                  {prog.description}
                </p>

                {/* Skills */}
                <div className="mb-5">
                  <div className={`text-xs font-semibold uppercase tracking-widest mb-3 ${prog.dark ? 'text-[#A8B4C8]' : 'text-[#A8B4C8]'}`}>
                    Skills Covered
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {prog.skills.map(skill => (
                      <span
                        key={skill}
                        className={`text-[11px] font-semibold px-2.5 py-1 rounded-lg ${
                          prog.dark
                            ? 'bg-white/8 text-[#A8B4C8]'
                            : 'bg-[#F5F7FA] text-[#A8B4C8]'
                        }`}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Duration */}
                <div className="flex items-center gap-2 mb-5">
                  <Clock size={13} className="text-[#A8B4C8]" />
                  <span className="text-[#A8B4C8] text-xs">{prog.duration}</span>
                </div>

                {/* Project tag */}
                <div className={`text-xs font-medium px-3 py-2 rounded-xl mb-6 ${
                  prog.dark ? 'bg-[#356DFF]/15 text-[#356DFF]' : 'bg-[#356DFF]/8 text-[#356DFF]'
                }`}>
                  🎯 {prog.projectTag}
                </div>

                {/* CTA */}
                <button
                  onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                  className={`w-full flex items-center justify-center gap-2 py-3.5 rounded-2xl font-bold text-sm transition-all duration-200 ${
                    prog.dark
                      ? 'bg-[#356DFF] text-white hover:bg-[#2558e8]'
                      : 'bg-[#151515] text-white hover:bg-[#222]'
                  }`}
                >
                  Apply Now <ArrowRight size={15} />
                </button>
              </motion.div>
            )
          })}
        </motion.div>

        {/* Bottom note */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="text-center text-[#A8B4C8] text-sm mt-12"
        >
          Program schedules and cohort openings are announced regularly. Contact us to stay informed.
        </motion.p>
      </div>
    </section>
  )
}
