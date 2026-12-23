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

export default function Contact() {
  const [form, setForm] = useState<FormState>({
    name: '', email: '', phone: '', subject: '', message: '',
  })
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm(f => ({ ...f, [e.target.name]: e.target.value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      setSubmitted(true)
    }, 1200)
  }

  return (
    <section id="contact" className="py-28 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="mb-16"
        >
          <span className="inline-block text-[#356DFF] font-semibold text-sm uppercase tracking-widest mb-4">Contact</span>
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6">
            <h2 className="text-5xl sm:text-6xl font-black text-[#151515] leading-tight max-w-xl">
              Start Your
              <br />
              <span className="text-[#356DFF]">Journey Today.</span>
            </h2>
            <p className="text-[#A8B4C8] text-lg max-w-md leading-relaxed">
              Have a question, want to apply or just want to know more? Send us a message and we'll be in touch.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-10">

          {/* Info panel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="bg-[#151515] rounded-3xl p-8 h-full relative overflow-hidden">
              <div className="absolute top-0 right-0 w-56 h-56 bg-[#356DFF]/12 rounded-full blur-[60px]" />
              <div className="relative z-10">
                <div className="text-4xl font-black text-[#356DFF] mb-2">S1</div>
                <div className="text-white font-bold text-lg mb-6">Step1 Solutions</div>
                <p className="text-[#A8B4C8] text-sm leading-relaxed mb-10">
                  Every great journey starts with Step 1. Reach out and let's figure out yours.
                </p>

                <div className="space-y-5">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#356DFF]/15 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      <Mail size={16} className="text-[#356DFF]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm mb-0.5">Email Us</div>
                      <div className="text-[#A8B4C8] text-sm">hello@step1solutions.com</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#356DFF]/15 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      <Phone size={16} className="text-[#356DFF]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm mb-0.5">Call Us</div>
                      <div className="text-[#A8B4C8] text-sm">+91 00000 00000</div>
                    </div>
                  </div>
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 bg-[#356DFF]/15 rounded-xl flex items-center justify-center shrink-0 mt-0.5">
                      <MapPin size={16} className="text-[#356DFF]" />
                    </div>
                    <div>
                      <div className="text-white font-semibold text-sm mb-0.5">Location</div>
                      <div className="text-[#A8B4C8] text-sm">India — Online & In-Person</div>
                    </div>
                  </div>
                </div>

                {/* Social */}
                <div className="mt-10 pt-8 border-t border-white/10">
                  <div className="text-white font-semibold text-sm mb-4">Follow Our Journey</div>
                  <div className="flex gap-3">
                    {['in', 'tw', 'gh', 'ig'].map(s => (
                      <button
                        key={s}
                        className="w-9 h-9 bg-white/8 hover:bg-[#356DFF]/20 rounded-xl flex items-center justify-center text-[#A8B4C8] hover:text-[#356DFF] text-xs font-bold uppercase transition-all duration-200"
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-3"
          >
            {submitted ? (
              <div className="bg-[#F5F7FA] rounded-3xl p-10 h-full flex flex-col items-center justify-center text-center min-h-[400px]">
                <div className="w-16 h-16 bg-[#356DFF]/10 rounded-full flex items-center justify-center mb-5">
                  <CheckCircle2 size={32} className="text-[#356DFF]" />
                </div>
                <h3 className="font-black text-2xl text-[#151515] mb-3">Message Sent!</h3>
                <p className="text-[#A8B4C8] max-w-sm">
                  Thanks for reaching out. We'll review your message and get back to you as soon as possible.
                </p>
                <button
                  onClick={() => { setSubmitted(false); setForm({ name: '', email: '', phone: '', subject: '', message: '' }) }}
                  className="mt-8 bg-[#356DFF] text-white font-bold px-6 py-3 rounded-xl text-sm hover:bg-[#2558e8] transition-colors"
                >
                  Send Another
                </button>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="bg-[#F5F7FA] rounded-3xl p-8 space-y-5"
              >
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#151515] uppercase tracking-wide mb-2">Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your full name"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#151515] placeholder-[#A8B4C8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#151515] uppercase tracking-wide mb-2">Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="you@email.com"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#151515] placeholder-[#A8B4C8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#151515] uppercase tracking-wide mb-2">Phone</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 00000 00000"
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#151515] placeholder-[#A8B4C8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#151515] uppercase tracking-wide mb-2">Subject *</label>
                    <select
                      name="subject"
                      required
                      value={form.subject}
                      onChange={handleChange}
                      className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#151515] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all appearance-none"
                    >
                      <option value="">Select a subject</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#151515] uppercase tracking-wide mb-2">Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Tell us what you're looking for..."
                    className="w-full bg-white border border-black/10 rounded-xl px-4 py-3 text-sm text-[#151515] placeholder-[#A8B4C8] outline-none focus:border-[#356DFF] focus:ring-2 focus:ring-[#356DFF]/20 transition-all resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.02, boxShadow: '0 0 24px rgba(53,109,255,0.35)' }}
                  whileTap={{ scale: 0.98 }}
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
