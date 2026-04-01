'use client'

import { useState, useEffect, useRef, useId } from 'react'
import { motion, AnimatePresence, useInView, useAnimation } from 'framer-motion'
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

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

const stagger = {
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
function Hero() { return null }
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
