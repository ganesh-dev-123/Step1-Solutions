import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react'

const testimonials = [
  {
    name: 'Aisha Rahman',
    role: 'Java Bootcamp Graduate',
    avatar: 'AR',
    color: '#356DFF',
    quote:
      'Before Step1 I was stuck watching tutorials and never actually building anything. Within weeks of the bootcamp I had a working REST API and knew how to reason about code properly. That shift is everything.',
  },
  {
    name: 'Karan Mehta',
    role: 'React Program Participant',
    avatar: 'KM',
    color: '#8B5CF6',
    quote:
      'The mentors actually looked at my code, told me what was wrong and explained why. I\'ve never learned faster. I went from struggling with JavaScript to shipping a live React app.',
  },
  {
    name: 'Priya Nair',
    role: 'AI Tools Program',
    avatar: 'PN',
    color: '#10B981',
    quote:
      'I joined knowing nothing about AI development. By the end I had integrated an LLM into a real project. The program doesn\'t just demo things — it makes you do the work.',
  },
]

export default function Testimonials() {
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)

  const go = (dir: number) => {
    setDirection(dir)
    setIndex(i => (i + dir + testimonials.length) % testimonials.length)
  }

  const t = testimonials[index]

  return (
    <section id="testimonials" className="py-28 bg-white overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">Testimonials</span>
          <h2 className="text-5xl font-black text-[#151515] leading-tight">
            Heard From
            <br />
            <span className="text-[#356DFF]">Our Learners.</span>
          </h2>
        </motion.div>

        <div className="relative">
          <AnimatePresence mode="wait" custom={direction}>
            <motion.div
              key={index}
              custom={direction}
              initial={{ opacity: 0, x: direction * 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -60 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className="bg-[#F5F7FA] rounded-3xl p-10 sm:p-14 relative overflow-hidden"
            >
              {/* Blue accent */}
              <div className="absolute top-0 left-0 w-56 h-56 bg-[#356DFF]/6 rounded-full blur-[60px]" />

              <Quote size={40} className="text-[#356DFF]/20 mb-6 relative z-10" />

              <p className="text-[#151515] text-xl sm:text-2xl font-medium leading-relaxed mb-10 relative z-10">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4 relative z-10">
                <div
                  className="w-12 h-12 rounded-full flex items-center justify-center font-black text-white text-sm"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="font-bold text-[#151515]">{t.name}</div>
                  <div className="text-[#A8B4C8] text-sm">{t.role}</div>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Controls */}
          <div className="flex items-center justify-between mt-8">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > index ? 1 : -1); setIndex(i) }}
                  className={`w-2 h-2 rounded-full transition-all duration-200 ${
                    i === index ? 'bg-[#356DFF] w-6' : 'bg-[#A8B4C8]'
                  }`}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => go(-1)}
                className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center hover:border-[#356DFF] hover:text-[#356DFF] transition-all duration-200"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={() => go(1)}
                className="w-11 h-11 rounded-full border border-black/10 flex items-center justify-center hover:border-[#356DFF] hover:text-[#356DFF] transition-all duration-200"
              >
                <ChevronRight size={18} />
              </button>
            </div>
          </div>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="text-center text-[#A8B4C8] text-sm mt-10"
        >
          Testimonials are from actual program participants. Names shared with consent.
        </motion.p>
      </div>
    </section>
  )
}
