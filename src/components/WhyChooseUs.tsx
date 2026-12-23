import { motion } from 'framer-motion'
import { Rocket, Wrench, Cpu, Users, Lightbulb, TrendingUp } from 'lucide-react'

const reasons = [
  {
    icon: Wrench,
    title: 'Practical Learning',
    description: 'No passive watching. Every session ends with something you built, fixed or shipped. Learning by doing is the only method we know.',
    dark: true,
  },
  {
    icon: Rocket,
    title: 'Real-World Projects',
    description: 'Build products that solve actual problems. Walk away with a portfolio that proves your skills to any employer.',
    dark: false,
  },
  {
    icon: Cpu,
    title: 'Modern Technologies',
    description: 'Java, Spring Boot, React, TypeScript, AI APIs — the tools companies actually use in production today.',
    dark: true,
  },
  {
    icon: Users,
    title: 'Mentorship-Driven',
    description: 'Get guidance from practitioners who actively work in the industry. Feedback on your code, your decisions and your direction.',
    dark: false,
  },
  {
    icon: Lightbulb,
    title: 'Innovation Culture',
    description: 'We encourage experimentation, smart failure and creative thinking. The best developers are the curious ones.',
    dark: false,
  },
  {
    icon: TrendingUp,
    title: 'Career-Focused Growth',
    description: 'Everything we teach is mapped to skills employers want. Code quality, communication, collaboration and delivery.',
    dark: true,
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] } },
}

export default function WhyChooseUs() {
  return (
    <section id="why" className="py-28 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">Why Us</span>
          <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight">
            Six Reasons to Choose
            <br />
            <span className="text-[#356DFF]">Step1 Solutions.</span>
          </h2>
        </motion.div>

        {/* Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {reasons.map((reason) => {
            const Icon = reason.icon
            return (
              <motion.div
                key={reason.title}
                variants={item}
                whileHover={{ y: -4, transition: { duration: 0.2 } }}
                className={`rounded-3xl p-8 relative overflow-hidden ${
                  reason.dark ? 'bg-[#151515]' : 'bg-white border border-black/8'
                }`}
              >
                {reason.dark && (
                  <div className="absolute top-0 right-0 w-40 h-40 bg-[#356DFF]/12 rounded-full blur-[50px]" />
                )}
                <div className={`w-12 h-12 rounded-2xl flex items-center justify-center mb-6 relative z-10 ${
                  reason.dark ? 'bg-[#356DFF]/20' : 'bg-[#356DFF]/10'
                }`}>
                  <Icon size={22} className="text-[#356DFF]" />
                </div>
                <h3 className={`font-bold text-xl mb-3 relative z-10 ${reason.dark ? 'text-white' : 'text-[#151515]'}`}>
                  {reason.title}
                </h3>
                <p className="text-[#A8B4C8] text-sm leading-relaxed relative z-10">
                  {reason.description}
                </p>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
