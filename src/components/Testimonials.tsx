import { motion } from 'framer-motion'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Aisha Rahman',
    role: 'Java Bootcamp Graduate',
    avatar: 'AR',
    color: '#356DFF',
    quote:
      "Before Step1 I was stuck watching tutorials and never actually building anything. Within weeks of the bootcamp I had a working REST API and knew how to reason about code properly. That shift is everything.",
    featured: false,
  },
  {
    name: 'Karan Mehta',
    role: 'React Program Participant',
    avatar: 'KM',
    color: '#7C3AED',
    quote:
      "The mentors actually looked at my code, told me what was wrong and explained why. I've never learned faster. I went from struggling with JavaScript to shipping a live React app.",
    featured: true,
  },
  {
    name: 'Priya Nair',
    role: 'AI Tools Program',
    avatar: 'PN',
    color: '#059669',
    quote:
      "I joined knowing nothing about AI development. By the end I had integrated an LLM into a real project. The program doesn't just demo things — it makes you do the work.",
    featured: false,
  },
]

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-white/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-14"
        >
          <div>
            <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
              Testimonials
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight">
              Heard From <span className="text-[#356DFF]">Our Learners.</span>
            </h2>
          </div>
          <p className="text-[#64748B] text-sm max-w-xs leading-relaxed">
            Real feedback from program participants. Names shared with consent.
          </p>
        </motion.div>

        {/* 3-Column Wall of Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.55, delay: i * 0.1 }}
              className={`relative rounded-3xl p-8 flex flex-col justify-between overflow-hidden ${
                t.featured
                  ? 'bg-[#151515] text-white shadow-xl shadow-[#151515]/15'
                  : 'bg-[#F5F7FA] border border-black/6 text-[#151515]'
              }`}
            >
              {t.featured && (
                <div className="absolute -top-12 -right-12 w-48 h-48 bg-[#356DFF]/20 rounded-full blur-[60px] pointer-events-none" />
              )}

              <div className="relative z-10">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: 5 }).map((_, s) => (
                      <Star key={s} size={15} fill="currentColor" />
                    ))}
                  </div>
                  <Quote
                    size={26}
                    className={t.featured ? 'text-white/15' : 'text-[#356DFF]/20'}
                  />
                </div>

                <blockquote
                  className={`text-base leading-relaxed font-medium mb-8 ${
                    t.featured ? 'text-[#F1F5F9]' : 'text-[#1E293B]'
                  }`}
                >
                  "{t.quote}"
                </blockquote>
              </div>

              <figcaption className="relative z-10 flex items-center gap-3.5 pt-5 border-t border-current/10">
                <div
                  className="w-11 h-11 rounded-full flex items-center justify-center font-black text-white text-xs shrink-0"
                  style={{ backgroundColor: t.color }}
                >
                  {t.avatar}
                </div>
                <div>
                  <div className={`font-bold text-sm ${t.featured ? 'text-white' : 'text-[#151515]'}`}>
                    {t.name}
                  </div>
                  <div className={`text-xs ${t.featured ? 'text-[#94A3B8]' : 'text-[#64748B]'}`}>
                    {t.role}
                  </div>
                </div>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  )
}
