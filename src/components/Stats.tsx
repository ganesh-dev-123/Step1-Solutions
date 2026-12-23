import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { GraduationCap, FolderGit2, Lightbulb, Sparkles } from 'lucide-react'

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
    description: 'Growing every cohort',
  },
  {
    icon: FolderGit2,
    value: 50,
    suffix: '+',
    label: 'Projects Delivered',
    description: 'Real-world portfolio impact',
  },
  {
    icon: Lightbulb,
    value: 10,
    suffix: '+',
    label: 'Learning Programs',
    description: 'Across modern tech domains',
  },
  {
    icon: Sparkles,
    value: 100,
    suffix: '%',
    label: 'Hands-On Focus',
    description: 'Build from day one',
  },
]

function StatItem({ stat, inView, index }: { stat: typeof stats[0]; inView: boolean; index: number }) {
  const count = useCountUp(stat.value, 1600, inView)
  const Icon = stat.icon
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="flex items-center gap-4 px-6 py-6 sm:py-7"
    >
      <div className="w-12 h-12 rounded-2xl bg-[#356DFF]/10 flex items-center justify-center shrink-0">
        <Icon size={22} className="text-[#356DFF]" />
      </div>
      <div>
        <div className="flex items-baseline gap-0.5 leading-none">
          <span className="text-3xl sm:text-4xl font-black text-[#151515] tabular-nums">{count}</span>
          <span className="text-xl sm:text-2xl font-black text-[#356DFF]">{stat.suffix}</span>
        </div>
        <div className="text-[#151515] font-bold text-sm mt-1">{stat.label}</div>
        <div className="text-[#64748B] text-xs mt-0.5">{stat.description}</div>
      </div>
    </motion.div>
  )
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="stats" ref={ref} className="relative z-20 px-4 sm:px-6 lg:px-8 -mt-14 pb-8 bg-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="bg-white rounded-3xl border border-black/8 shadow-[0_20px_60px_rgba(15,23,42,0.08)] overflow-hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-black/6">
            {stats.map((stat, i) => (
              <div
                key={stat.label}
                className={i >= 2 ? 'sm:border-t sm:border-black/6 lg:border-t-0' : ''}
              >
                <StatItem stat={stat} inView={inView} index={i} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
