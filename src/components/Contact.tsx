import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, Mail, Phone, MapPin, CheckCircle2 } from 'lucide-react'

interface FormState {
  name: string
  email: string
  phone: string
  subject: string
  message: string
}

const subjects = [
  'Program Inquiry',
  'Software Development Services',
  'AI Solutions',
  'Partnership',
  'Other',
]

const socials = [
  { id: 'in', label: 'LinkedIn' },
  { id: 'tw', label: 'Twitter' },
  { id: 'gh', label: 'GitHub' },
  { id: 'ig', label: 'Instagram' },
]

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 900)
  }

  return (
    <section id="contact" className="py-24 bg-white/65 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65 }}
          className="max-w-2xl mb-14"
        >
          <span className="inline-block text-[#356DFF] font-bold text-xs uppercase tracking-[0.2em] mb-3">
            Contact
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-[#151515] leading-[1.08] tracking-tight mb-4">
            Start Your <span className="text-[#356DFF]">Journey Today.</span>
          </h2>
          <p className="text-[#475569] text-base sm:text-lg leading-relaxed">
            Have a question, want to apply, or just want to learn more? Send us a message and we'll be in touch.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">

          {/* Dark Info Panel */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5"
          >
            <div className="bg-[#151515] rounded-3xl p-8 sm:p-10 h-full relative overflow-hidden flex flex-col justify-between">
              <div className="absolute -top-12 -right-12 w-60 h-60 bg-[#356DFF]/20 rounded-full blur-[70px] pointer-events-none" />
              <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-cyan-400/10 rounded-full blur-[50px] pointer-events-none" />

              <div className="relative z-10">
                <img
                  src={`${import.meta.env.BASE_URL}s1-logo.png`}
                  alt="Step1 Solutions"
                  className="h-12 w-auto object-contain mb-5 drop-shadow-[0_4px_14px_rgba(53,109,255,0.3)]"
                />
                <h3 className="text-white font-extrabold text-2xl mb-3">Step1 Solutions</h3>
                <p className="text-[#CBD5E1] text-sm sm:text-base leading-relaxed mb-10 max-w-sm">
                  Every great journey starts with Step 1. Reach out and let's figure out your next milestone together.
                </p>

                <div className="space-y-5">
                  <a
                    href="mailto:hello@step1solutions.com"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 bg-[#356DFF]/18 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#356DFF] transition-colors">
                      <Mail size={18} className="text-[#7DA2FF] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm mb-0.5">Email Us</div>
                      <div className="text-[#CBD5E1] group-hover:text-white text-sm transition-colors">
                        hello@step1solutions.com
                      </div>
                    </div>
                  </a>

                  <a
                    href="tel:+910000000000"
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-11 h-11 bg-[#356DFF]/18 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-[#356DFF] transition-colors">
                      <Phone size={18} className="text-[#7DA2FF] group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm mb-0.5">Call Us</div>
                      <div className="text-[#CBD5E1] group-hover:text-white text-sm transition-colors">
                        +91 00000 00000
                      </div>
                    </div>
                  </a>

                  <div className="flex items-start gap-4">
                    <div className="w-11 h-11 bg-[#356DFF]/18 rounded-xl flex items-center justify-center shrink-0">
                      <MapPin size={18} className="text-[#7DA2FF]" />
                    </div>
                    <div>
                      <div className="text-white font-bold text-sm mb-0.5">Location</div>
                      <div className="text-[#CBD5E1] text-sm">India — Online & In-Person</div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Social */}
              <div className="relative z-10 mt-10 pt-7 border-t border-white/10">
                <div className="text-white font-bold text-xs uppercase tracking-widest mb-4">
                  Follow Our Journey
                </div>
                <div className="flex gap-2.5">
                  {socials.map(s => (
                    <button
                      key={s.id}
                      type="button"
                      aria-label={s.label}
                      className="w-10 h-10 bg-white/8 hover:bg-[#356DFF] rounded-xl flex items-center justify-center text-[#CBD5E1] hover:text-white text-xs font-bold uppercase transition-colors duration-200"
                    >
                      {s.id}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form Panel */}
          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="lg:col-span-7"
          >
            {submitted ? (
              <div className="bg-[#F5F7FA] border border-black/8 rounded-3xl p-10 h-full flex flex-col items-center justify-center text-center min-h-[420px]">
                <div className="w-16 h-16 bg-[#356DFF]/12 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-[#356DFF]" />
                </div>
                <h3 className="font-black text-2xl text-[#151515] mb-3">Message Received!</h3>
                <p className="text-[#475569] text-sm sm:text-base max-w-sm leading-relaxed">
                  Thanks for reaching out, {form.name || 'there'}. Connect this form to your email endpoint when deploying to deliver inquiries live.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false)
                    setForm({ name: '', email: '', phone: '', subject: '', message: '' })
                  }}
                  className="mt-8 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold px-6 py-3 rounded-xl text-sm transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#F5F7FA] border border-black/6 rounded-3xl p-7 sm:p-10 space-y-5 h-full"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-bold text-[#151515] uppercase tracking-wider mb-2">
                      Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#151515] placeholder-[#94A3B8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-bold text-[#151515] uppercase tracking-wider mb-2">
                      Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#151515] placeholder-[#94A3B8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-phone" className="block text-xs font-bold text-[#151515] uppercase tracking-wider mb-2">
                      Phone
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#151515] placeholder-[#94A3B8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label htmlFor="contact-subject" className="block text-xs font-bold text-[#151515] uppercase tracking-wider mb-2">
                      Subject *
                    </label>
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#151515] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    >
                      <option value="">Select a subject</option>
                      {subjects.map(s => (
                        <option key={s} value={s}>{s}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-bold text-[#151515] uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what you're looking for..."
                    className="w-full bg-white border border-black/10 rounded-xl px-4 py-3.5 text-sm text-[#151515] placeholder-[#94A3B8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.015, boxShadow: '0 10px 28px rgba(53,109,255,0.3)' }}
                  whileTap={{ scale: 0.985 }}
                  type="submit"
                  disabled={loading}
                  className="w-full bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold py-4 rounded-2xl flex items-center justify-center gap-2 text-sm transition-colors duration-200 disabled:opacity-70"
                >
                  {loading ? (
                    <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Send Message <Send size={15} /></>
                  )}
                </motion.button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
