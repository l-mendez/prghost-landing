'use client'

import { useState, useEffect, useRef, useId } from 'react'
import { motion, AnimatePresence, useInView, useAnimation, type Variants } from 'framer-motion'
import {
  GitFork,
  Terminal,
  GitPullRequest,
  GitBranch,
  Map,
  Globe,
  Video,
  Key,
  Lock,
  Layers,
  Sliders,
  MessageSquare,
  Target,
  Sparkles,
} from 'lucide-react'

// ─── Shared animation variants ───────────────────────────────────────────────

const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger: Variants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
}

// ─── Ghost SVG ───────────────────────────────────────────────────────────────

function GhostLogo({ size = 36, float = false }: { size?: number; float?: boolean }) {
  const uid = useId()
  const gradId = `gg${uid.replace(/:/g, '')}`

  const svg = (
    <svg width={size} height={size} viewBox="0 0 36 36" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id={gradId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#3B82F6" />
          <stop offset="100%" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <path
        d="M18 4C8 4 5 12 5 18L5 32L9 28L13 32L17 28L21 32L25 28L29 32L31 32L31 18C31 12 28 4 18 4Z"
        fill={`url(#${gradId})`}
      />
      <circle cx="13" cy="18" r="2" fill="white" />
      <circle cx="23" cy="18" r="2" fill="white" />
    </svg>
  )

  if (float) {
    return (
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        {svg}
      </motion.div>
    )
  }
  return svg
}

// ─── Animated background orbs ────────────────────────────────────────────────

function AnimatedBackground() {
  return (
    <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
      <motion.div
        className="absolute -top-64 -left-64 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(59,130,246,0.4) 0%, transparent 70%)',
          filter: 'blur(120px)',
        }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -bottom-64 -right-64 w-[700px] h-[700px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(99,102,241,0.3) 0%, transparent 70%)',
          filter: 'blur(120px)',
        }}
        animate={{ x: [0, -40, 0], y: [0, 30, 0] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
      />
    </div>
  )
}

// ─── Section placeholders (filled in subsequent tasks) ───────────────────────

function Navbar() {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText('npm i -g prghost')
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <motion.nav
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className="sticky top-0 z-50 backdrop-blur-md"
      style={{
        backgroundColor: 'rgba(4,7,15,0.8)',
        borderBottom: '1px solid rgba(255,255,255,0.06)',
      }}
    >
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
        {/* Logo + wordmark */}
        <div className="flex items-center gap-2.5">
          <GhostLogo size={36} />
          <span className="font-semibold text-[#F8FAFC] text-lg tracking-tight">PR Ghost</span>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-4">
          <a
            href="https://github.com/l-mendez/prghost"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 text-[#64748B] hover:text-[#F8FAFC] transition-colors text-sm"
          >
            <GitFork size={16} />
            <span>GitHub</span>
          </a>

          <button
            onClick={handleCopy}
            className="flex items-center px-3 py-1.5 rounded-full font-mono text-sm cursor-pointer select-none"
            style={{
              backgroundColor: '#0D1424',
              border: '1px solid rgba(59,130,246,0.4)',
            }}
          >
            <AnimatePresence mode="wait">
              {copied ? (
                <motion.span
                  key="copied"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  className="text-green-400"
                >
                  Copied ✓
                </motion.span>
              ) : (
                <motion.span
                  key="cmd"
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.15 }}
                  style={{ color: '#60A5FA' }}
                >
                  npm i -g prghost
                </motion.span>
              )}
            </AnimatePresence>
          </button>
        </div>
      </div>
    </motion.nav>
  )
}
const HERO_LINES: { text: string; type: 'command' | 'success' | 'empty' }[] = [
  { text: '$ prg run --pr 42 --repo acme/web --base-url http://localhost:3000', type: 'command' },
  { text: '', type: 'empty' },
  { text: 'Analyzed 8 changed files', type: 'success' },
  { text: 'Mapped 3 affected routes, 11 behavior changes', type: 'success' },
  { text: 'Explored 4 pages, found 9 findings', type: 'success' },
  { text: 'Generated script with 31 steps', type: 'success' },
  { text: 'Recorded 94.2s video', type: 'success' },
  { text: 'Video saved to walkthrough.mp4', type: 'success' },
]

function HeroTerminal() {
  const [visibleCount, setVisibleCount] = useState(0)
  const [cursorOn, setCursorOn] = useState(true)

  useEffect(() => {
    if (visibleCount < HERO_LINES.length) {
      const t = setTimeout(() => setVisibleCount((v) => v + 1), 400)
      return () => clearTimeout(t)
    }
  }, [visibleCount])

  useEffect(() => {
    const t = setInterval(() => setCursorOn((v) => !v), 530)
    return () => clearInterval(t)
  }, [])

  return (
    <div
      className="rounded-2xl p-5 w-full max-w-2xl mx-auto font-mono text-sm"
      style={{ backgroundColor: '#0D1424', border: '1px solid rgba(59,130,246,0.2)' }}
    >
      <div className="flex gap-1.5 mb-4">
        <div className="w-3 h-3 rounded-full bg-red-500/80" />
        <div className="w-3 h-3 rounded-full bg-yellow-400/80" />
        <div className="w-3 h-3 rounded-full bg-green-500/80" />
      </div>

      <div className="space-y-0.5 min-h-[160px]">
        {HERO_LINES.slice(0, visibleCount).map((line, i) => {
          if (line.type === 'empty') return <div key={i} className="h-3" />
          return (
            <motion.div
              key={i}
              className="leading-6"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.1 }}
            >
              {line.type === 'command' ? (
                <motion.span
                  style={{ color: '#60A5FA' }}
                  initial="hidden"
                  animate="visible"
                  variants={{ visible: { transition: { staggerChildren: 0.03 } } }}
                >
                  {line.text.split('').map((ch, ci) => (
                    <motion.span
                      key={ci}
                      variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                    >
                      {ch}
                    </motion.span>
                  ))}
                </motion.span>
              ) : (
                <>
                  <span style={{ color: '#4ADE80' }}>  ✔  </span>
                  <motion.span
                    className="text-slate-300"
                    initial="hidden"
                    animate="visible"
                    variants={{ visible: { transition: { staggerChildren: 0.03 } } }}
                  >
                    {line.text.split('').map((ch, ci) => (
                      <motion.span
                        key={ci}
                        variants={{ hidden: { opacity: 0 }, visible: { opacity: 1 } }}
                      >
                        {ch}
                      </motion.span>
                    ))}
                  </motion.span>
                </>
              )}
            </motion.div>
          )
        })}

        {visibleCount > 0 && (
          <span
            className="text-blue-400 font-bold"
            style={{ opacity: cursorOn ? 1 : 0, transition: 'opacity 0.05s' }}
          >
            ▊
          </span>
        )}
      </div>
    </div>
  )
}

function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center px-6 py-20 relative">
      <div className="max-w-4xl mx-auto w-full">
        <motion.div
          className="flex flex-col items-center text-center gap-8"
          initial="hidden"
          animate="visible"
          variants={stagger}
        >
          {/* Ghost logo — floating */}
          <motion.div variants={fadeInUp}>
            <GhostLogo size={64} float />
          </motion.div>

          {/* Badge */}
          <motion.div variants={fadeInUp}>
            <div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm text-slate-300"
              style={{ backgroundColor: '#0D1424', border: '1px solid rgba(255,255,255,0.08)' }}
            >
              <motion.span
                className="w-2 h-2 rounded-full bg-blue-500 block shrink-0"
                animate={{ scale: [1, 1.4, 1], opacity: [1, 0.6, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              />
              Powered by Claude Code
            </div>
          </motion.div>

          {/* Headline */}
          <motion.div variants={fadeInUp}>
            <h1 className="text-6xl md:text-8xl font-bold leading-none tracking-tight">
              <span className="block bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent pb-2">
                Every PR deserves
              </span>
              <span className="block">
                <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                  a{' '}
                </span>
                <span className="relative inline-block">
                  <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                    walkthrough
                  </span>
                  <motion.span
                    className="absolute bottom-0 left-0 right-0 h-[3px] rounded-full bg-blue-500 block"
                    style={{ transformOrigin: 'left' }}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.8, delay: 0.7, ease: 'easeOut' }}
                  />
                </span>
                <span className="bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent">
                  .
                </span>
              </span>
            </h1>
          </motion.div>

          {/* Subheadline */}
          <motion.p variants={fadeInUp} className="text-lg text-slate-400 max-w-2xl">
            PR Ghost analyzes your diff, explores your running app, and records a narrated video
            walkthrough — all in one command.
          </motion.p>

          {/* CTAs */}
          <motion.div variants={fadeInUp} className="flex items-center gap-4 flex-wrap justify-center">
            <motion.a
              href="#get-started"
              className="px-6 py-3 rounded-xl font-semibold text-white bg-blue-500"
              whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              Get Started →
            </motion.a>
            <motion.a
              href="#"
              className="px-6 py-3 rounded-xl font-semibold text-white"
              style={{ border: '1px solid rgba(255,255,255,0.3)' }}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              Watch Example
            </motion.a>
          </motion.div>

          {/* Terminal */}
          <motion.div variants={fadeInUp} className="w-full">
            <HeroTerminal />
          </motion.div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 text-xs"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.6 }}
      >
        <motion.div
          className="flex flex-col items-center gap-1.5"
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        >
          <div className="w-5 h-8 rounded-full border border-slate-600 flex items-start justify-center pt-1.5">
            <div className="w-1 h-2 rounded-full bg-slate-500" />
          </div>
          <span>Scroll to explore</span>
        </motion.div>
      </motion.div>
    </section>
  )
}
function UseCases() { return null }
function HowItWorks() { return null }
function FeatureGrid() { return null }
function GetStarted() { return null }
function Footer() { return null }

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function Page() {
  return (
    <main className="relative min-h-screen">
      <AnimatedBackground />
      <Navbar />
      <Hero />
      <UseCases />
      <HowItWorks />
      <FeatureGrid />
      <GetStarted />
      <Footer />
    </main>
  )
}
