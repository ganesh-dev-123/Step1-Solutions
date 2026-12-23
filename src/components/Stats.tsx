import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, FolderGit2, Lightbulb } from 'lucide-react'

function useCountUp(target: number, duration: number, inView: boolean) {
  const [count, setCount] = useState(0)
  useEffect(() => {
    if (!inView) return
    let start = 0
    const step = target / (duration / 16)
    const timer = setInterval(() => {
      start += step
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)
    return () => clearInterval(timer)
  }, [inView, target, duration])
  return count
}

const stats = [
  {
    icon: GraduationCap,
    value: 500,
    suffix: '+',
    label: 'Students Empowered',
    description: 'and growing every cohort',
    color: '#356DFF',
  },
  {
    icon: FolderGit2,
    value: 50,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'real-world impact',
    color: '#356DFF',
  },
  {
    icon: Lightbulb,
    value: 10,
    suffix: '+',
    label: 'Learning Programs',
    description: 'across tech domains',
    color: '#356DFF',
  },
]

function StatItem({ stat, inView }: { stat: typeof stats[0]; inView: boolean }) {
  const count = useCountUp(stat.value, 1800, inView)
  const Icon = stat.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="flex items-center gap-5 px-8 py-6 flex-1 min-w-[200px]"
    >
      <div className="w-12 h-12 rounded-2xl bg-[#356DFF]/10 flex items-center justify-center shrink-0">
        <Icon size={22} className="text-[#356DFF]" />
      </div>
      <div>
        <div className="flex items-baseline gap-0.5">
          <span className="text-4xl font-black text-[#151515]">{count}</span>
          <span className="text-2xl font-black text-[#356DFF]">{stat.suffix}</span>
        </div>
        <div className="text-[#151515] font-semibold text-sm">{stat.label}</div>
        <div className="text-[#A8B4C8] text-xs mt-0.5">{stat.description}</div>
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section ref={ref} className="py-6 px-4 bg-white border-t border-b border-black/5">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col sm:flex-row items-center justify-between divide-y sm:divide-y-0 sm:divide-x divide-black/8">
          {stats.map((stat) => (
            <StatItem key={stat.label} stat={stat} inView={inView} />
          ))}
        </div>
      </div>
    </section>
  )
}
