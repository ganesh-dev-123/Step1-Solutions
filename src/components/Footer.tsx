import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin, Check } from 'lucide-react'

const quickLinks = ['Home', 'About', 'Services', 'Programs', 'Projects', 'FAQ', 'Contact']
const serviceLinks = ['Software Development', 'AI & Technology', 'Training & Skills', 'Real-World Projects']
const programLinks = ['Java Developer Bootcamp', 'React & Frontend', 'AI Tools for Developers']

const scrollTo = (id: string) => {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
}

const idMap: Record<string, string> = {
  Home: 'home',
  About: 'about',
  Services: 'services',
  Programs: 'programs',
  Projects: 'projects',
  FAQ: 'faq',
  Contact: 'contact',
}

export default function Footer() {
  const [email, setEmail] = useState('')
  const [subscribed, setSubscribed] = useState(false)

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    setSubscribed(true)
    setEmail('')
  }

  return (
    <footer className="bg-[#151515] text-white overflow-hidden relative pt-12">
      {/* Top accent glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[780px] h-[220px] bg-[#356DFF]/10 rounded-full blur-[90px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Floating Rounded CTA Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.65 }}
          className="bg-gradient-to-br from-[#356DFF] via-[#2563EB] to-[#1D4ED8] rounded-3xl p-8 sm:p-12 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 shadow-2xl shadow-[#356DFF]/20 mb-16"
        >
          <div className="max-w-xl">
            <h2 className="text-3xl sm:text-4xl font-black text-white leading-tight mb-2">
              Ready to take Step 1?
            </h2>
            <p className="text-white/85 text-base">
              Every great journey begins with a single decision. Join our next cohort or start a project conversation.
            </p>
          </div>
          <button
            onClick={() => scrollTo('contact')}
            className="shrink-0 inline-flex items-center gap-2 bg-white hover:bg-[#F1F5F9] text-[#151515] font-bold px-7 py-4 rounded-2xl transition-colors duration-200 shadow-lg"
          >
            Get Started <ArrowRight size={18} />
          </button>
        </motion.div>

        {/* Main Footer Grid */}
        <div className="pb-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-4">
            <div className="flex items-center gap-3 mb-5">
              <img
                src={`${import.meta.env.BASE_URL}s1-logo.png`}
                alt="Step1 Solutions"
                className="h-9 w-auto object-contain"
              />
              <span className="font-extrabold text-sm tracking-widest uppercase">
                STEP1 <span className="text-[#7DA2FF]">SOLUTIONS</span>
              </span>
            </div>
            <p className="text-[#CBD5E1] text-sm leading-relaxed mb-6 max-w-sm">
              Technology learning and development for the next generation of builders and innovators.
            </p>
            <div className="space-y-2.5 text-sm">
              <a
                href="mailto:hello@step1solutions.com"
                className="flex items-center gap-3 text-[#CBD5E1] hover:text-white transition-colors"
              >
                <Mail size={15} className="text-[#7DA2FF] shrink-0" />
                hello@step1solutions.com
              </a>
              <a
                href="tel:+910000000000"
                className="flex items-center gap-3 text-[#CBD5E1] hover:text-white transition-colors"
              >
                <Phone size={15} className="text-[#7DA2FF] shrink-0" />
                +91 00000 00000
              </a>
              <div className="flex items-center gap-3 text-[#CBD5E1]">
                <MapPin size={15} className="text-[#7DA2FF] shrink-0" />
                India — Online & In-Person
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div className="lg:col-span-2">
            <div className="text-white font-bold text-xs uppercase tracking-widest mb-5">Explore</div>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(idMap[link] || link.toLowerCase())}
                    className="text-[#CBD5E1] hover:text-[#7DA2FF] text-sm transition-colors duration-150"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="lg:col-span-3">
            <div className="text-white font-bold text-xs uppercase tracking-widest mb-5">Services & Tracks</div>
            <ul className="space-y-3 mb-6">
              {serviceLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-[#CBD5E1] hover:text-[#7DA2FF] text-sm transition-colors duration-150 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
            <ul className="space-y-2.5 pt-4 border-t border-white/10">
              {programLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo('programs')}
                    className="text-[#94A3B8] hover:text-white text-xs transition-colors duration-150 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Cohort Updates Newsletter */}
          <div className="sm:col-span-2 lg:col-span-3">
            <div className="text-white font-bold text-xs uppercase tracking-widest mb-4">
              Cohort Updates
            </div>
            <p className="text-[#CBD5E1] text-sm leading-relaxed mb-4">
              Get notified when new learning cohorts and project tracks open.
            </p>

            {subscribed ? (
              <div className="flex items-center gap-2 bg-[#356DFF]/20 border border-[#356DFF]/40 text-white text-xs font-semibold px-4 py-3 rounded-xl">
                <Check size={15} className="text-[#7DA2FF] shrink-0" />
                <span>You're on the list!</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="flex flex-col gap-2.5">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  aria-label="Email for cohort updates"
                  className="w-full bg-white/8 border border-white/12 rounded-xl px-4 py-3 text-sm text-white placeholder-[#94A3B8] outline-none focus:border-[#356DFF] transition-colors"
                />
                <button
                  type="submit"
                  className="w-full bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold text-sm py-3 rounded-xl transition-colors"
                >
                  Notify Me
                </button>
              </form>
            )}

            {/* Social */}
            <div className="mt-7 flex gap-2">
              {[
                { id: 'in', label: 'LinkedIn' },
                { id: 'tw', label: 'Twitter' },
                { id: 'gh', label: 'GitHub' },
                { id: 'ig', label: 'Instagram' },
              ].map(s => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={s.label}
                  className="w-9 h-9 bg-white/8 hover:bg-[#356DFF] rounded-xl flex items-center justify-center text-[#CBD5E1] hover:text-white text-xs font-bold uppercase transition-colors duration-200"
                >
                  {s.id}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[#94A3B8] text-xs">
            © {new Date().getFullYear()} Step1 Solutions. All rights reserved.
          </span>
          <span className="text-[#94A3B8] text-xs">
            Every great journey starts with <span className="text-[#7DA2FF] font-semibold">Step 1.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
