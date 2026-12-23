import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus, ArrowRight, MessageSquare } from 'lucide-react'

const faqs = [
  {
    q: 'What is Step1 Solutions?',
    a: 'Step1 Solutions is a technology-focused learning and development organisation. We run structured programs, mentorship sessions and project tracks to help students and aspiring developers build real skills in software development, AI and modern technology.',
  },
  {
    q: 'What programs are currently available?',
    a: "We currently offer the Java Developer Bootcamp, the React & Frontend Engineering program and the AI Tools for Developers specialisation. New cohorts open periodically — contact us to find out what's coming next.",
  },
  {
    q: 'Who can join Step1 Solutions programs?',
    a: 'Anyone with a genuine interest in learning technology. Some programs start from complete beginner level, others assume basic programming knowledge. Each program describes the starting point clearly so you can choose the right fit.',
  },
  {
    q: 'How do I apply for a program?',
    a: "Use the Contact section on this page or click any \"Apply Now\" button. Tell us which program interests you and a little about where you are in your learning journey. We'll get back to you with the next steps.",
  },
  {
    q: 'Are there any guarantees about job placement or certification?',
    a: "We don't make promises we can't keep. We focus on building real, demonstrable skills and a portfolio of work that makes you competitive. What you get out depends significantly on what you put in — we provide the structure, mentorship and projects; you provide the commitment.",
  },
  {
    q: 'How can I contact Step1 Solutions?',
    a: 'Fill in the contact form below, or reach us directly via the email and social media links in the footer. We respond to all genuine inquiries.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(0)

  return (
    <section id="faq" className="py-24 bg-[#F5F7FA]/68 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">

          {/* Left sticky intro & quick CTA */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.65 }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
              FAQ
            </span>
            <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight mb-4">
              Common <span className="text-[#356DFF]">Questions.</span>
            </h2>
            <p className="text-[#475569] text-base leading-relaxed mb-8">
              Everything you need to know about how our programs, projects, and mentorship tracks work.
            </p>

            <div className="bg-white rounded-3xl border border-black/8 p-6 shadow-sm">
              <div className="w-11 h-11 rounded-2xl bg-[#356DFF]/10 flex items-center justify-center mb-4">
                <MessageSquare size={20} className="text-[#356DFF]" />
              </div>
              <h3 className="font-bold text-lg text-[#151515] mb-1.5">
                Still have a question?
              </h3>
              <p className="text-[#475569] text-sm leading-relaxed mb-5">
                Reach out directly and we'll help you choose the right learning path.
              </p>
              <button
                onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
                className="inline-flex items-center gap-2 bg-[#151515] hover:bg-[#356DFF] text-white font-semibold text-sm px-5 py-3 rounded-xl transition-colors"
              >
                Ask Us Anything <ArrowRight size={15} />
              </button>
            </div>
          </motion.div>

          {/* Right Accordion */}
          <div className="lg:col-span-7 space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = openIdx === i
              return (
                <motion.div
                  key={faq.q}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-20px' }}
                  transition={{ duration: 0.45, delay: i * 0.05 }}
                  className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                    isOpen
                      ? 'bg-[#151515] border-[#356DFF]/35 shadow-lg shadow-[#151515]/10'
                      : 'bg-white border-black/8 hover:border-[#356DFF]/25'
                  }`}
                >
                  <button
                    onClick={() => setOpenIdx(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className={`font-bold text-base ${isOpen ? 'text-white' : 'text-[#151515]'}`}>
                      {faq.q}
                    </span>
                    <span
                      className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
                        isOpen ? 'bg-[#356DFF] text-white' : 'bg-[#F5F7FA] text-[#475569]'
                      }`}
                    >
                      {isOpen ? <Minus size={15} /> : <Plus size={15} />}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                        className="overflow-hidden"
                      >
                        <div className="px-6 pb-6">
                          <p className="text-[#CBD5E1] text-sm leading-relaxed">{faq.a}</p>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
