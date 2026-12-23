import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

const faqs = [
  {
    q: 'What is Step1 Solutions?',
    a: 'Step1 Solutions is a technology-focused learning and development organisation. We run structured programs, mentorship sessions and project tracks to help students and aspiring developers build real skills in software development, AI and modern technology.',
  },
  {
    q: 'What programs are currently available?',
    a: 'We currently offer the Java Developer Bootcamp, the React & Frontend Engineering program and the AI Tools for Developers specialisation. New cohorts open periodically — contact us to find out what\'s coming next.',
  },
  {
    q: 'Who can join Step1 Solutions programs?',
    a: 'Anyone with a genuine interest in learning technology. Some programs start from complete beginner level, others assume basic programming knowledge. Each program page describes the starting point clearly so you can choose the right fit.',
  },
  {
    q: 'How do I apply for a program?',
    a: 'Use the Contact section on this page or click any "Apply Now" button. Tell us which program interests you and a little about where you are in your learning journey. We\'ll get back to you with the next steps.',
  },
  {
    q: 'Are there any guarantees about job placement or certification?',
    a: 'We don\'t make promises we can\'t keep. We focus on building real, demonstrable skills and a portfolio of work that makes you competitive. What you get out depends significantly on what you put in — we provide the structure, mentorship and projects; you provide the commitment.',
  },
  {
    q: 'How can I contact Step1 Solutions?',
    a: 'Fill in the contact form below, or reach us directly via the email and social media links in the footer. We respond to all genuine inquiries.',
  },
]

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState<number | null>(null)

  return (
    <section id="faq" className="py-28 bg-[#F5F7FA] overflow-hidden">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="text-center mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">FAQ</span>
          <h2 className="text-5xl font-black text-[#151515] leading-tight">
            Common
            <br />
            <span className="text-[#356DFF]">Questions.</span>
          </h2>
        </motion.div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-20px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                openIdx === i
                  ? 'bg-[#151515] border-[#356DFF]/30'
                  : 'bg-white border-black/8 hover:border-[#356DFF]/20'
              }`}
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left"
              >
                <span className={`font-semibold text-base ${openIdx === i ? 'text-white' : 'text-[#151515]'}`}>
                  {faq.q}
                </span>
                <span className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center transition-colors ${
                  openIdx === i ? 'bg-[#356DFF]' : 'bg-[#F5F7FA]'
                }`}>
                  {openIdx === i
                    ? <Minus size={14} className="text-white" />
                    : <Plus size={14} className="text-[#A8B4C8]" />
                  }
                </span>
              </button>

              <AnimatePresence initial={false}>
                {openIdx === i && (
                  <motion.div
                    key="answer"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-5">
                      <p className="text-[#A8B4C8] text-sm leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
