import { useEffect, useRef, useState } from 'react'
import { motion, useTransform, MotionValue } from 'framer-motion'
import { Check, Code2, Brain, BookOpen } from 'lucide-react'

interface Props {
  springX: MotionValue<number>
  springY: MotionValue<number>
}

export default function HeroCharacter({ springX, springY }: Props) {
  const [blink, setBlink] = useState(false)
  const [typingIdx, setTypingIdx] = useState(0)
  const codeSnippet = 'const future = build();'
  const rocketAngle = useRef(0)
  const [rocketPos, setRocketPos] = useState({ x: 0, y: 0, angle: 0 })

  // Parallax offsets for each layer — different strengths
  const c1x = useTransform(springX, [-1, 1], [-8, 8])
  const c1y = useTransform(springY, [-1, 1], [-6, 6])
  const c2x = useTransform(springX, [-1, 1], [10, -10])
  const c2y = useTransform(springY, [-1, 1], [-8, 8])
  const c3x = useTransform(springX, [-1, 1], [-6, 6])
  const c3y = useTransform(springY, [-1, 1], [5, -5])

  // Blink every 3-5s
  useEffect(() => {
    let timer: ReturnType<typeof setTimeout>
    const schedule = () => {
      const delay = 3000 + Math.random() * 2000
      timer = setTimeout(() => {
        setBlink(true)
        setTimeout(() => {
          setBlink(false)
          schedule()
        }, 150)
      }, delay)
    }
    schedule()
    return () => clearTimeout(timer)
  }, [])

  // Typing animation
  useEffect(() => {
    const interval = setInterval(() => {
      setTypingIdx(i => {
        if (i >= codeSnippet.length) return 0
        return i + 1
      })
    }, 120)
    return () => clearInterval(interval)
  }, [])

  // Rocket orbital animation
  useEffect(() => {
    let raf: number
    const animate = () => {
      rocketAngle.current += 0.008
      const a = rocketAngle.current
      const rx = 160
      const ry = 110
      const x = Math.cos(a) * rx
      const y = Math.sin(a) * ry * 0.6
      const angle =
        Math.atan2(Math.cos(a) * ry * 0.6, -Math.sin(a) * rx) * (180 / Math.PI)
      setRocketPos({ x, y, angle })
      raf = requestAnimationFrame(animate)
    }
    raf = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <div className="relative w-full max-w-[520px] mx-auto select-none" style={{ height: 500 }}>

      {/* Blue glow behind character */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-72 h-72 bg-[#356DFF]/15 rounded-full blur-[60px] pointer-events-none" />

      {/* Character SVG illustration */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2"
        style={{ zIndex: 10 }}
      >
        <svg
          width="300"
          height="380"
          viewBox="0 0 300 380"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="drop-shadow-2xl"
        >
          {/* Body / Hoodie */}
          <rect x="70" y="195" width="160" height="160" rx="20" fill="#0F1B3D" />
          <rect x="118" y="195" width="64" height="8" rx="4" fill="#1a2a52" />
          {/* S1 logo on hoodie */}
          <rect x="130" y="280" width="40" height="28" rx="6" fill="#356DFF" opacity="0.9" />
          <text x="150" y="299" textAnchor="middle" fill="white" fontSize="11" fontWeight="900" fontFamily="Inter, sans-serif">S1</text>

          {/* Neck */}
          <rect x="130" y="175" width="40" height="30" rx="10" fill="#C8956A" />

          {/* Head */}
          <ellipse cx="150" cy="145" rx="58" ry="62" fill="#C8956A" />

          {/* Hair */}
          <path d="M94 125 Q96 78 150 72 Q204 78 206 125 Q200 90 150 85 Q100 90 94 125Z" fill="#1a0a00" />
          <path d="M96 108 Q100 95 110 92 Q105 100 108 108Z" fill="#2a1500" />
          <path d="M200 108 Q198 95 190 92 Q195 100 194 108Z" fill="#2a1500" />
          <path d="M110 80 Q130 70 150 72 Q130 78 118 88Z" fill="#2a1500" />
          <path d="M190 80 Q170 70 150 72 Q170 78 182 88Z" fill="#2a1500" />

          {/* Ears */}
          <ellipse cx="93" cy="152" rx="10" ry="13" fill="#C8956A" />
          <ellipse cx="207" cy="152" rx="10" ry="13" fill="#C8956A" />
          <ellipse cx="93" cy="152" rx="6" ry="8" fill="#b87a52" />
          <ellipse cx="207" cy="152" rx="6" ry="8" fill="#b87a52" />

          {/* Eyes background */}
          <ellipse cx="130" cy="148" rx="16" ry="17" fill="white" />
          <ellipse cx="170" cy="148" rx="16" ry="17" fill="white" />

          {/* Iris */}
          <ellipse cx="130" cy="150" rx="9" ry="10" fill="#2a1a0a" />
          <ellipse cx="170" cy="150" rx="9" ry="10" fill="#2a1a0a" />
          <ellipse cx="133" cy="146" rx="3" ry="3" fill="white" />
          <ellipse cx="173" cy="146" rx="3" ry="3" fill="white" />

          {/* Blinking */}
          {blink && (
            <>
              <rect x="114" y="142" width="32" height="14" rx="7" fill="#C8956A" />
              <rect x="154" y="142" width="32" height="14" rx="7" fill="#C8956A" />
            </>
          )}

          {/* Glasses */}
          <rect x="112" y="138" width="34" height="24" rx="8" fill="none" stroke="#1a1a2e" strokeWidth="2.5" />
          <rect x="154" y="138" width="34" height="24" rx="8" fill="none" stroke="#1a1a2e" strokeWidth="2.5" />
          <line x1="146" y1="150" x2="154" y2="150" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="112" y1="150" x2="96" y2="152" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="188" y1="150" x2="204" y2="152" stroke="#1a1a2e" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="113" y="139" width="32" height="22" rx="7" fill="#356DFF" opacity="0.06" />
          <rect x="155" y="139" width="32" height="22" rx="7" fill="#356DFF" opacity="0.06" />

          {/* Nose */}
          <ellipse cx="150" cy="168" rx="5" ry="4" fill="#b87a52" />

          {/* Smile */}
          <path d="M134 180 Q150 194 166 180" stroke="#8b4513" strokeWidth="2.5" fill="none" strokeLinecap="round" />

          {/* Arms */}
          <path d="M70 215 Q40 240 50 300 Q60 320 90 325" stroke="#0F1B3D" strokeWidth="28" strokeLinecap="round" fill="none" />
          <ellipse cx="90" cy="328" rx="18" ry="14" fill="#C8956A" />
          <path d="M230 215 Q260 240 250 300 Q240 320 210 325" stroke="#0F1B3D" strokeWidth="28" strokeLinecap="round" fill="none" />
          <ellipse cx="210" cy="328" rx="18" ry="14" fill="#C8956A" />

          {/* Laptop base */}
          <rect x="40" y="330" width="220" height="38" rx="8" fill="#1a1a2e" />
          {/* Laptop screen hinge */}
          <rect x="55" y="260" width="190" height="80" rx="12" fill="#1a1a2e" />
          {/* Screen */}
          <rect x="62" y="266" width="176" height="68" rx="8" fill="#0d0d1e" />
          <rect x="62" y="266" width="176" height="68" rx="8" fill="#356DFF" opacity="0.08" />

          {/* Code on screen */}
          <text x="72" y="284" fill="#356DFF" fontSize="7" fontFamily="monospace" opacity="0.9">
            {codeSnippet.slice(0, typingIdx)}
            <tspan fill="#A8B4C8" opacity="0.6">|</tspan>
          </text>
          <text x="72" y="296" fill="#4ADE80" fontSize="6.5" fontFamily="monospace" opacity="0.7">// Step1 Solutions</text>
          <text x="72" y="308" fill="#A8B4C8" fontSize="6" fontFamily="monospace" opacity="0.6">import &#123; learn &#125; from 's1';</text>

          {/* S1 on laptop base */}
          <text x="150" y="348" textAnchor="middle" fill="#356DFF" fontSize="11" fontWeight="900" fontFamily="Inter, sans-serif" opacity="0.8">S1</text>

          {/* Keyboard */}
          <rect x="58" y="336" width="184" height="24" rx="4" fill="#252545" />
          {[0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => (
            <rect key={i} x={68 + i * 18} y="340" width="12" height="7" rx="2" fill="#1a1a2e" opacity="0.8" />
          ))}
          {[0, 1, 2, 3, 4, 5, 6, 7].map(i => (
            <rect key={i} x={77 + i * 18} y="350" width="12" height="7" rx="2" fill="#1a1a2e" opacity="0.8" />
          ))}
        </svg>
      </motion.div>

      {/* Floating card: Code panel */}
      <motion.div
        style={{ x: c1x, y: c1y, zIndex: 20 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.6, duration: 0.5 }}
        className="absolute top-8 left-0 bg-[#151515]/90 backdrop-blur-md border border-[#356DFF]/30 rounded-2xl p-3 w-36 shadow-xl shadow-[#356DFF]/10"
      >
        <div className="flex items-center gap-2 mb-2">
          <Code2 size={14} className="text-[#356DFF]" />
          <span className="text-white text-xs font-semibold">Code Editor</span>
        </div>
        <div className="space-y-1">
          <div className="h-1.5 bg-[#356DFF]/60 rounded-full w-full" />
          <div className="h-1.5 bg-[#356DFF]/30 rounded-full w-3/4" />
          <div className="h-1.5 bg-green-400/40 rounded-full w-5/6" />
          <div className="h-1.5 bg-[#356DFF]/20 rounded-full w-2/3" />
        </div>
        <div className="mt-2 text-[9px] text-[#A8B4C8] font-mono opacity-80">&lt;/&gt; building...</div>
      </motion.div>

      {/* Floating card: AI / Checklist */}
      <motion.div
        style={{ x: c2x, y: c2y, zIndex: 20 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.75, duration: 0.5 }}
        className="absolute top-12 right-0 bg-white border border-[#356DFF]/20 rounded-2xl p-3 w-40 shadow-xl shadow-black/10"
      >
        <div className="flex items-center gap-2 mb-2">
          <Brain size={14} className="text-[#356DFF]" />
          <span className="text-[#151515] text-xs font-semibold">AI Interface</span>
        </div>
        <div className="space-y-1.5">
          {['Build', 'Learn', 'Grow'].map(item => (
            <div key={item} className="flex items-center gap-2">
              <Check size={10} className="text-[#356DFF]" />
              <span className="text-[#151515] text-[10px] font-medium">{item}</span>
            </div>
          ))}
        </div>
        <div className="mt-2 bg-[#356DFF] text-white text-[9px] font-bold px-2 py-1 rounded-lg text-center">
          Dream Big. Achieve More.
        </div>
      </motion.div>

      {/* Floating card: Books */}
      <motion.div
        style={{ x: c3x, y: c3y, zIndex: 20 }}
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.9, duration: 0.5 }}
        className="absolute bottom-20 right-4 w-32 shadow-xl"
      >
        <div className="flex flex-col gap-1.5">
          {[
            { label: 'Java', color: '#FF6B35' },
            { label: 'React', color: '#61DAFB' },
            { label: 'AI', color: '#356DFF' },
          ].map(book => (
            <div
              key={book.label}
              className="flex items-center gap-2 bg-white border border-black/8 rounded-xl px-3 py-2 shadow-sm"
            >
              <BookOpen size={12} style={{ color: book.color }} />
              <span className="text-[#151515] text-xs font-bold">{book.label}</span>
            </div>
          ))}
        </div>
      </motion.div>

      {/* Floating decorative orbs */}
      <motion.div
        animate={{ y: [0, -12, 0], rotate: [0, 180, 360] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-24 right-24 w-5 h-5 bg-[#356DFF] rounded-full opacity-60 blur-[1px]"
        style={{ zIndex: 5 }}
      />
      <motion.div
        animate={{ y: [0, 10, 0], x: [0, -6, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
        className="absolute bottom-32 left-8 w-3 h-3 bg-[#356DFF]/80 rounded-full"
        style={{ zIndex: 5 }}
      />
      <motion.div
        animate={{ scale: [1, 1.4, 1], opacity: [0.4, 0.8, 0.4] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
        className="absolute top-40 left-10 w-4 h-4 border-2 border-[#356DFF]/50 rounded-full"
        style={{ zIndex: 5 }}
      />

      {/* Orbital path */}
      <svg
        className="absolute left-1/2 top-1/2 pointer-events-none"
        style={{ transform: 'translate(-50%, -50%)', zIndex: 4 }}
        width="380"
        height="260"
        viewBox="-190 -130 380 260"
      >
        <ellipse
          cx="0" cy="0"
          rx="160" ry="96"
          fill="none"
          stroke="#356DFF"
          strokeWidth="1"
          strokeDasharray="6 8"
          opacity="0.2"
        />
      </svg>

      {/* Rocket */}
      <div
        className="absolute pointer-events-none"
        style={{
          left: '50%',
          top: '50%',
          transform: `translate(${rocketPos.x - 14}px, ${rocketPos.y - 14}px) rotate(${rocketPos.angle + 90}deg)`,
          zIndex: 25,
        }}
      >
        {/* Engine trail */}
        <div
          className="absolute -bottom-5 left-1/2 -translate-x-1/2 w-2 rounded-full"
          style={{
            height: 20,
            background: 'linear-gradient(to bottom, rgba(53,109,255,0.8), transparent)',
            filter: 'blur(2px)',
          }}
        />
        <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
          <ellipse cx="14" cy="12" rx="7" ry="11" fill="#356DFF" />
          <ellipse cx="14" cy="8" rx="4" ry="6" fill="#6b9fff" />
          <path d="M7 16 L4 22 L10 20Z" fill="#356DFF" opacity="0.8" />
          <path d="M21 16 L24 22 L18 20Z" fill="#356DFF" opacity="0.8" />
          <ellipse cx="14" cy="12" rx="3" ry="4" fill="white" opacity="0.3" />
          <ellipse cx="14" cy="23" rx="3" ry="2" fill="#A8C4FF" opacity="0.9" />
          <ellipse cx="14" cy="24" rx="2" ry="1.5" fill="white" opacity="0.7" />
        </svg>
      </div>
    </div>
  )
}
