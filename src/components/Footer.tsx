import { motion } from 'framer-motion'
import { ArrowRight, Mail, Phone, MapPin } from 'lucide-react'

const quickLinks = ['Home', 'About Us', 'Services', 'Programs', 'Projects', 'Contact']
const serviceLinks = ['Software Development', 'AI & Technology', 'Training & Skills', 'Real-World Projects']
const programLinks = ['Java Developer Bootcamp', 'React & Frontend', 'AI Tools for Developers']

const scrollTo = (id: string) => {
  const el = document.getElementById(id)
  if (el) el.scrollIntoView({ behavior: 'smooth' })
}

const idMap: Record<string, string> = {
  'Home': 'home', 'About Us': 'about', 'Services': 'services',
  'Programs': 'programs', 'Projects': 'projects', 'Contact': 'contact',
}

export default function Footer() {
  return (
    <footer className="bg-[#151515] text-white overflow-hidden relative">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[200px] bg-[#356DFF]/6 rounded-full blur-[80px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* CTA band */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="py-16 border-b border-white/10 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <div className="text-3xl sm:text-4xl font-black mb-2">
              Ready to take Step 1?
            </div>
            <div className="text-[#A8B4C8]">Every great journey begins with a single decision.</div>
          </div>
          <button
            onClick={() => scrollTo('contact')}
            className="shrink-0 flex items-center gap-2 bg-[#356DFF] hover:bg-[#2558e8] text-white font-bold px-7 py-4 rounded-2xl transition-colors duration-200"
          >
            Get Started <ArrowRight size={18} />
          </button>
        </motion.div>

        {/* Main footer grid */}
        <div className="py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-9 h-9 bg-[#356DFF] rounded-lg flex items-center justify-center font-black text-white text-sm">
                S1
              </div>
              <span className="font-bold text-sm tracking-widest uppercase">
                STEP1 <span className="text-[#356DFF]">SOLUTIONS</span>
              </span>
            </div>
            <p className="text-[#A8B4C8] text-sm leading-relaxed mb-6">
              Technology learning and development for the next generation of builders and innovators.
            </p>
            <div className="space-y-2.5">
              <div className="flex items-center gap-3 text-[#A8B4C8] text-sm">
                <Mail size={14} className="text-[#356DFF] shrink-0" />
                hello@step1solutions.com
              </div>
              <div className="flex items-center gap-3 text-[#A8B4C8] text-sm">
                <Phone size={14} className="text-[#356DFF] shrink-0" />
                +91 00000 00000
              </div>
              <div className="flex items-center gap-3 text-[#A8B4C8] text-sm">
                <MapPin size={14} className="text-[#356DFF] shrink-0" />
                India — Online & In-Person
              </div>
            </div>
          </div>

          {/* Quick links */}
          <div>
            <div className="text-white font-bold text-sm uppercase tracking-widest mb-5">Quick Links</div>
            <ul className="space-y-3">
              {quickLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo(idMap[link] || link.toLowerCase())}
                    className="text-[#A8B4C8] hover:text-[#356DFF] text-sm transition-colors duration-150"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <div className="text-white font-bold text-sm uppercase tracking-widest mb-5">Services</div>
            <ul className="space-y-3">
              {serviceLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo('services')}
                    className="text-[#A8B4C8] hover:text-[#356DFF] text-sm transition-colors duration-150 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Programs */}
          <div>
            <div className="text-white font-bold text-sm uppercase tracking-widest mb-5">Programs</div>
            <ul className="space-y-3">
              {programLinks.map(link => (
                <li key={link}>
                  <button
                    onClick={() => scrollTo('programs')}
                    className="text-[#A8B4C8] hover:text-[#356DFF] text-sm transition-colors duration-150 text-left"
                  >
                    {link}
                  </button>
                </li>
              ))}
            </ul>

            {/* Social */}
            <div className="mt-8">
              <div className="text-white font-bold text-sm uppercase tracking-widest mb-4">Follow Us</div>
              <div className="flex gap-2">
                {[
                  { id: 'in', label: 'LinkedIn' },
                  { id: 'tw', label: 'Twitter' },
                  { id: 'gh', label: 'GitHub' },
                  { id: 'ig', label: 'Instagram' },
                ].map(s => (
                  <button
                    key={s.id}
                    aria-label={s.label}
                    className="w-9 h-9 bg-white/8 hover:bg-[#356DFF] rounded-xl flex items-center justify-center text-[#A8B4C8] hover:text-white text-xs font-bold uppercase transition-all duration-200"
                  >
                    {s.id}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="py-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3">
          <span className="text-[#A8B4C8] text-xs">
            © {new Date().getFullYear()} Step1 Solutions. All rights reserved.
          </span>
          <span className="text-[#A8B4C8] text-xs">
            Every great journey starts with <span className="text-[#356DFF] font-semibold">Step 1.</span>
          </span>
        </div>
      </div>
    </footer>
  )
}
