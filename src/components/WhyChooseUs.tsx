import { motion } from 'framer-motion'
import { Rocket, Wrench, Cpu, Users, Lightbulb, TrendingUp } from 'lucide-react'

const reasons = [
  {
    icon: Wrench,
    title: 'Practical Learning',
    description:
      'No passive watching. Every session ends with something you built, fixed, or shipped. Learning by doing is the only method we know.',
    span: 'lg:col-span-7',
    tone: 'dark' as const,
  },
  {
    icon: Rocket,
    title: 'Real-World Projects',
    description:
      'Build products that solve actual problems and walk away with a portfolio that proves your skills.',
    span: 'lg:col-span-5',
    tone: 'light' as const,
  },
  {
    icon: Cpu,
    title: 'Modern Technologies',
    description:
      'Java, Spring Boot, React, TypeScript, and AI APIs — the tools teams ship with today.',
    span: 'lg:col-span-4',
    tone: 'blue' as const,
  },
  {
    icon: Users,
    title: 'Mentorship-Driven',
    description:
      'Direct guidance from active practitioners on your code, decisions, and career direction.',
    span: 'lg:col-span-4',
    tone: 'light' as const,
  },
  {
    icon: Lightbulb,
    title: 'Innovation Culture',
    description:
      'We encourage smart experimentation and creative problem-solving — the best developers stay curious.',
    span: 'lg:col-span-4',
    tone: 'light' as const,
  },
  {
    icon: TrendingUp,
    title: 'Career-Focused Growth',
    description:
      'Every sprint maps directly to real engineering habits: clean code quality, communication, collaboration, and reliable delivery.',
    span: 'lg:col-span-12',
    tone: 'dark-wide' as const,
  },
]

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-24 bg-[#F5F7FA]/68 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Left-aligned tight header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="text-center max-w-2xl mx-auto mb-14"
        >
          <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
            Why Us
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight">
            Six Reasons to Choose <span className="text-[#356DFF]">Step1 Solutions.</span>
          </h2>
        </motion.div>

        {/* Varied Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
          {reasons.map((reason, i) => {
            const Icon = reason.icon
            const isDark = reason.tone === 'dark' || reason.tone === 'dark-wide'
            const isBlue = reason.tone === 'blue'

            return (
              <motion.div
                key={reason.title}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: i * 0.06 }}
                whileHover={{ y: -3, transition: { duration: 0.2 } }}
                className={`${reason.span} ${
                  reason.tone === 'dark-wide' ? 'md:col-span-2' : ''
                } rounded-3xl p-7 sm:p-8 relative overflow-hidden ${
                  isDark
                    ? 'bg-[#151515] text-white'
                    : isBlue
                    ? 'bg-[#356DFF] text-white'
                    : 'bg-white border border-black/8 text-[#151515] shadow-sm'
                }`}
              >
                {isDark && (
                  <div className="absolute -top-12 -right-12 w-52 h-52 bg-[#356DFF]/18 rounded-full blur-[60px] pointer-events-none" />
                )}
                {isBlue && (
                  <div className="absolute -bottom-12 -right-10 w-44 h-44 bg-white/15 rounded-full blur-[45px] pointer-events-none" />
                )}

                <div
                  className={`relative z-10 flex ${
                    reason.tone === 'dark-wide'
                      ? 'flex-col sm:flex-row sm:items-center gap-6'
                      : 'flex-col'
                  }`}
                >
                  <div
                    className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                      reason.tone === 'dark-wide' ? '' : 'mb-5'
                    } ${
                      isBlue
                        ? 'bg-white/20 text-white'
                        : isDark
                        ? 'bg-[#356DFF]/20 text-[#7DA2FF]'
                        : 'bg-[#356DFF]/10 text-[#356DFF]'
                    }`}
                  >
                    <Icon size={22} />
                  </div>

                  <div className={reason.tone === 'dark-wide' ? 'flex-1' : ''}>
                    <h3
                      className={`font-extrabold text-xl mb-2 ${
                        isDark || isBlue ? 'text-white' : 'text-[#151515]'
                      }`}
                    >
                      {reason.title}
                    </h3>
                    <p
                      className={`text-sm sm:text-[15px] leading-relaxed ${
                        isBlue
                          ? 'text-white/90'
                          : isDark
                          ? 'text-[#CBD5E1]'
                          : 'text-[#475569]'
                      }`}
                    >
                      {reason.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
