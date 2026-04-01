# PR Ghost Landing Page — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a fully static single-page marketing landing page for PR Ghost using Next.js 15 App Router, TypeScript, Tailwind CSS v4, and Framer Motion.

**Architecture:** All section components are defined as inline functions in `app/page.tsx` (marked `'use client'`). Global animated background orbs are `position:fixed` elements. Static export via `next.config.ts`. No separate component files.

**Tech Stack:** Next.js 15 App Router, TypeScript, Tailwind CSS v4, Framer Motion, lucide-react

---

## File Map

| File | Purpose |
|---|---|
| `next.config.ts` | `output: 'export'`, `images.unoptimized: true` |
| `app/layout.tsx` | Root layout: Inter font, dark bg, metadata |
| `app/globals.css` | Tailwind v4 import, smooth scroll, scrollbar, Inter variable |
| `app/page.tsx` | All sections as inline component functions; single default export |

---

## Task 1: Scaffold Next.js 15 project

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`
- Create: `app/layout.tsx`, `app/globals.css`

- [ ] **Step 1: Initialize Next.js 15 in the existing directory**

```bash
cd /Users/lolo/Documents/code/prghost-landing
npx create-next-app@15 . --typescript --tailwind --app --no-src-dir --eslint --import-alias "@/*" --yes
```

If prompted about existing files, accept. This scaffolds Next.js 15 with Tailwind and TypeScript.

- [ ] **Step 2: Install Framer Motion and lucide-react**

```bash
npm install framer-motion lucide-react
```

- [ ] **Step 3: Verify Tailwind v4 is installed — upgrade if needed**

```bash
npm list tailwindcss | head -5
```

If output shows `tailwindcss@3.x`, upgrade:
```bash
npm install tailwindcss@^4 @tailwindcss/postcss@^4
```

Then update `postcss.config.mjs`:
```js
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
export default config
```

- [ ] **Step 4: Replace `next.config.ts` with static export config**

```ts
import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  output: 'export',
  images: {
    unoptimized: true,
  },
}

export default nextConfig
```

- [ ] **Step 5: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' })

export const metadata: Metadata = {
  title: 'PR Ghost — Automated PR Video Walkthroughs',
  description:
    'PR Ghost analyzes your diff, explores your running app, and records a narrated video walkthrough — all in one command.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-[#04070F] text-[#F8FAFC] antialiased overflow-x-hidden">
        {children}
      </body>
    </html>
  )
}
```

- [ ] **Step 6: Replace `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  --font-family-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;
}

html {
  scroll-behavior: smooth;
}

::-webkit-scrollbar { width: 6px; }
::-webkit-scrollbar-track { background: #04070F; }
::-webkit-scrollbar-thumb { background: #1e3a5f; border-radius: 3px; }
```

- [ ] **Step 7: Verify dev server starts**

```bash
npm run dev
```

Expected: Server starts at `http://localhost:3000`, default page visible, no errors.

- [ ] **Step 8: Remove boilerplate**

```bash
rm -f public/next.svg public/vercel.svg app/page.tsx app/globals.css
```

Then recreate `app/globals.css` with the content from Step 6.

- [ ] **Step 9: Commit scaffold**

```bash
git add -A
git commit -m "chore: scaffold Next.js 15 with Tailwind v4 and Framer Motion"
```

---

## Task 2: page.tsx shell — imports, variants, GhostLogo, AnimatedBackground

**Files:**
- Create: `app/page.tsx`

- [ ] **Step 1: Create `app/page.tsx`**

```tsx
'use client'

import { useState, useEffect, useRef, useId } from 'react'
import { motion, AnimatePresence, useInView, useAnimation } from 'framer-motion'
import {
  Github,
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

function Navbar() { return null }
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
```

- [ ] **Step 2: Verify TypeScript compiles**

```bash
npx tsc --noEmit
```

Expected: No errors.

- [ ] **Step 3: Verify blank dark page loads**

```bash
npm run dev
```

Open `http://localhost:3000` — dark background with animated blue/indigo orbs, no console errors.

- [ ] **Step 4: Commit**

```bash
git add app/page.tsx
git commit -m "feat: page shell with GhostLogo, AnimatedBackground, shared animation variants"
```

---

## Task 3: Navbar

**Files:**
- Modify: `app/page.tsx` — replace `function Navbar() { return null }`

- [ ] **Step 1: Replace the Navbar placeholder**

Find `function Navbar() { return null }` and replace with:

```tsx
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
            <Github size={16} />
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
```

- [ ] **Step 2: Verify in browser**

Navbar slides in from top on load, has blur background, GitHub link, and copy pill. Clicking the pill shows "Copied ✓" in green for 2s then reverts.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Navbar with slide-in and copy-pill AnimatePresence"
```

---

## Task 4: Hero section

**Files:**
- Modify: `app/page.tsx` — replace `function Hero() { return null }`

- [ ] **Step 1: Add the HERO_LINES constant and HeroTerminal component directly above the Hero function**

Find `function Hero() { return null }` and replace with this entire block:

```tsx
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
```

- [ ] **Step 2: Verify in browser**

Hero shows: floating ghost logo, pulsing badge, gradient headline with blue underline drawing in, subheadline, two CTA buttons, terminal with lines typing in one by one at 400ms with character-by-character reveal, blinking cursor, and scroll indicator bouncing at bottom.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Hero section with typewriter terminal and headline underline animation"
```

---

## Task 5: Use Cases section

**Files:**
- Modify: `app/page.tsx` — replace `function UseCases() { return null }`

- [ ] **Step 1: Replace the UseCases placeholder**

Find `function UseCases() { return null }` and replace with:

```tsx
function MiniTerminal({ lines }: { lines: string[] }) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [visibleCount, setVisibleCount] = useState(0)

  useEffect(() => {
    if (!isInView) return
    if (visibleCount >= lines.length) return
    const t = setTimeout(() => setVisibleCount((v) => v + 1), 350)
    return () => clearTimeout(t)
  }, [isInView, visibleCount, lines.length])

  return (
    <div
      ref={ref}
      className="rounded-xl p-4 font-mono text-xs mt-4 flex-1"
      style={{ backgroundColor: '#070d1a', border: '1px solid rgba(59,130,246,0.15)' }}
    >
      <div className="flex gap-1 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
      </div>
      <div className="space-y-0.5">
        {lines.slice(0, visibleCount).map((line, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.15 }}
            className="leading-5"
          >
            {line.startsWith('$') ? (
              <span style={{ color: '#60A5FA' }}>{line}</span>
            ) : line.trim() === '' ? (
              <span className="block h-2" />
            ) : (
              <span className="text-slate-400">{line}</span>
            )}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function YamlBlock() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [visibleCount, setVisibleCount] = useState(0)

  const lines: React.ReactNode[] = [
    <><span style={{ color: '#6366F1' }}>name</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>PR Walkthrough</span></>,
    <><span style={{ color: '#6366F1' }}>on</span><span className="text-slate-400">: [</span><span style={{ color: '#4ADE80' }}>pull_request</span><span className="text-slate-400">]</span></>,
    <span className="block h-2" />,
    <><span style={{ color: '#6366F1' }}>jobs</span><span className="text-slate-400">:</span></>,
    <><span className="text-slate-400">{'  '}</span><span style={{ color: '#6366F1' }}>walkthrough</span><span className="text-slate-400">:</span></>,
    <><span className="text-slate-400">{'    '}</span><span style={{ color: '#6366F1' }}>runs-on</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>ubuntu-latest</span></>,
    <><span className="text-slate-400">{'    '}</span><span style={{ color: '#6366F1' }}>steps</span><span className="text-slate-400">:</span></>,
    <><span className="text-slate-400">{'      - '}</span><span style={{ color: '#6366F1' }}>uses</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>actions/checkout@v4</span></>,
    <><span className="text-slate-400">{'      - '}</span><span style={{ color: '#6366F1' }}>name</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>Generate walkthrough</span></>,
    <><span className="text-slate-400">{'        '}</span><span style={{ color: '#6366F1' }}>uses</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>l-mendez/prghost-action@v1</span></>,
    <><span className="text-slate-400">{'        '}</span><span style={{ color: '#6366F1' }}>with</span><span className="text-slate-400">:</span></>,
    <><span className="text-slate-400">{'          '}</span><span style={{ color: '#6366F1' }}>pr</span><span className="text-slate-400">: </span><span style={{ color: '#F59E0B' }}>{`\${{ github.event.pull_request.number }}`}</span></>,
    <><span className="text-slate-400">{'          '}</span><span style={{ color: '#6366F1' }}>repo</span><span className="text-slate-400">: </span><span style={{ color: '#F59E0B' }}>{`\${{ github.repository }}`}</span></>,
    <><span className="text-slate-400">{'          '}</span><span style={{ color: '#6366F1' }}>base-url</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>https://preview.acme.dev</span></>,
  ]

  useEffect(() => {
    if (!isInView) return
    if (visibleCount >= lines.length) return
    const t = setTimeout(() => setVisibleCount((v) => v + 1), 120)
    return () => clearTimeout(t)
  }, [isInView, visibleCount, lines.length])

  return (
    <div
      ref={ref}
      className="rounded-xl p-4 font-mono text-xs mt-4 flex-1"
      style={{ backgroundColor: '#070d1a', border: '1px solid rgba(99,102,241,0.15)' }}
    >
      <div className="flex gap-1 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
      </div>
      <div className="space-y-0.5 leading-5">
        {lines.slice(0, visibleCount).map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.1 }}>
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function SkillBlock() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })
  const [phase, setPhase] = useState(0)

  const jsonLines: React.ReactNode[] = [
    <span className="text-slate-400">{'{'}</span>,
    <><span className="text-slate-400">{'  '}</span><span style={{ color: '#6366F1' }}>"name"</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>"pr-walkthrough"</span><span className="text-slate-400">,</span></>,
    <><span className="text-slate-400">{'  '}</span><span style={{ color: '#6366F1' }}>"description"</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>"Generate a video walkthrough for a PR"</span><span className="text-slate-400">,</span></>,
    <><span className="text-slate-400">{'  '}</span><span style={{ color: '#6366F1' }}>"command"</span><span className="text-slate-400">: </span><span style={{ color: '#4ADE80' }}>"prg run --pr {'{{pr}}'} --repo {'{{repo}}'}"</span></>,
    <span className="text-slate-400">{'}'}</span>,
  ]

  const convoLines: React.ReactNode[] = [
    <><span className="text-slate-500">You: </span><span className="text-slate-300">Review PR #84 and create a walkthrough</span></>,
    <span className="block h-2" />,
    <><span style={{ color: '#60A5FA' }}>Claude: </span><span className="text-slate-300">{"I'll analyze the changes and generate a walkthrough video..."}</span></>,
    <><span className="text-slate-500">{'       '}</span><span style={{ color: '#8B5CF6' }}>Using pr-walkthrough skill →</span></>,
    <><span className="text-slate-500">{'       '}</span><span style={{ color: '#4ADE80' }}>✔ Video saved to pr-84-walkthrough.mp4</span></>,
  ]

  useEffect(() => {
    if (!isInView) return
    if (phase >= jsonLines.length + convoLines.length + 1) return
    const t = setTimeout(() => setPhase((v) => v + 1), phase < jsonLines.length ? 150 : 300)
    return () => clearTimeout(t)
  }, [isInView, phase, jsonLines.length, convoLines.length])

  const jsonVisible = Math.min(phase, jsonLines.length)
  const convoVisible = Math.max(0, phase - jsonLines.length - 1)

  return (
    <div
      ref={ref}
      className="rounded-xl p-4 font-mono text-xs mt-4 flex-1"
      style={{ backgroundColor: '#070d1a', border: '1px solid rgba(139,92,246,0.15)' }}
    >
      <div className="flex gap-1 mb-3">
        <div className="w-2.5 h-2.5 rounded-full bg-red-500/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/70" />
        <div className="w-2.5 h-2.5 rounded-full bg-green-500/70" />
      </div>
      <div className="space-y-0.5 leading-5">
        {jsonLines.slice(0, jsonVisible).map((line, i) => (
          <motion.div key={i} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.1 }}>
            {line}
          </motion.div>
        ))}
        {phase > jsonLines.length && (
          <div className="border-t border-slate-700/50 my-2" />
        )}
        {convoLines.slice(0, convoVisible).map((line, i) => (
          <motion.div key={`c${i}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.1 }}>
            {line}
          </motion.div>
        ))}
      </div>
    </div>
  )
}

function UseCases() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null)

  const cards = [
    {
      accent: '#3B82F6',
      icon: <Terminal size={22} />,
      badgeBg: 'rgba(59,130,246,0.15)',
      title: 'CLI — Run it yourself',
      desc: 'Point PR Ghost at any branch or PR. One command generates the full video. Works with any dev server.',
      demo: (
        <MiniTerminal
          lines={[
            '$ prg run \\',
            '    --pr 84 \\',
            '    --repo acme/web \\',
            '    --base-url http://localhost:3000 \\',
            '    --output demo.mp4',
          ]}
        />
      ),
      tags: ['CLI', 'Any stack', 'Local'],
    },
    {
      accent: '#6366F1',
      icon: <GitPullRequest size={22} />,
      badgeBg: 'rgba(99,102,241,0.15)',
      title: 'GitHub Actions — On every PR',
      desc: 'Drop a workflow file in your repo. PR Ghost runs on every pull request and posts the video as a comment.',
      demo: <YamlBlock />,
      tags: ['GitHub Actions', 'Auto-post', 'Preview URLs'],
    },
    {
      accent: '#8B5CF6',
      icon: <GhostLogo size={22} />,
      badgeBg: 'rgba(139,92,246,0.15)',
      title: 'Claude Code Skill — Let your agent use it',
      desc: 'Register PR Ghost as a skill in your Claude Code setup. Your coding agent can now generate walkthrough videos on demand, mid-task.',
      demo: <SkillBlock />,
      tags: ['Claude Code', 'Agent', 'Skill'],
    },
  ]

  return (
    <section className="py-32 px-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.p variants={fadeInUp} className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-3">
            Use Cases
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent mb-4"
          >
            One tool, three workflows
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-slate-400 max-w-xl mx-auto">
            Whether you&apos;re in the terminal, a CI pipeline, or building an agent — PR Ghost fits in.
          </motion.p>
        </motion.div>

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {cards.map((card, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeInUp}
              onHoverStart={() => setHoveredIdx(i)}
              onHoverEnd={() => setHoveredIdx(null)}
              animate={{
                opacity: hoveredIdx !== null && hoveredIdx !== i ? 0.7 : 1,
                scale: hoveredIdx === i ? 1.02 : 1,
                y: hoveredIdx === i ? -4 : 0,
                boxShadow:
                  hoveredIdx === i
                    ? `0 0 40px ${card.accent}30`
                    : '0 0 0px transparent',
              }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="rounded-2xl p-8 flex flex-col min-h-[480px] cursor-default"
              style={{
                backgroundColor: '#0D1424',
                border: `1px solid rgba(255,255,255,0.08)`,
                borderTop: `3px solid ${card.accent}`,
              }}
            >
              {/* Icon badge */}
              <div
                className="w-11 h-11 rounded-xl flex items-center justify-center mb-5"
                style={{ backgroundColor: card.badgeBg, color: card.accent }}
              >
                {card.icon}
              </div>

              <h3 className="text-lg font-semibold text-white mb-3">{card.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{card.desc}</p>

              {/* Code demo */}
              <div className="flex-1 flex flex-col">{card.demo}</div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mt-5">
                {card.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-2.5 py-1 rounded-full text-xs text-slate-400"
                    style={{ backgroundColor: 'rgba(255,255,255,0.05)', border: '1px solid rgba(255,255,255,0.08)' }}
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

Scroll to the section. Three cards appear with staggered fade-in. Hovering a card scales it up; others dim slightly. YAML lines reveal line-by-line, skill block types in with separator. Tags visible at bottom of each card.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Use Cases section with mutual-dimming cards and animated code demos"
```

---

## Task 6: How It Works section

**Files:**
- Modify: `app/page.tsx` — replace `function HowItWorks() { return null }`

- [ ] **Step 1: Replace the HowItWorks placeholder**

Find `function HowItWorks() { return null }` and replace with:

```tsx
function HowItWorks() {
  const lineRef = useRef(null)
  const isLineInView = useInView(lineRef, { once: true, margin: '-80px' })
  const lineControls = useAnimation()

  useEffect(() => {
    if (isLineInView) lineControls.start({ scaleX: 1 })
  }, [isLineInView, lineControls])

  const steps = [
    {
      num: '01',
      icon: <GitBranch size={24} />,
      title: 'Diff analysis',
      desc: 'Reads the raw diff and categorizes every changed file by type: page, component, style, API route.',
    },
    {
      num: '02',
      icon: <Map size={24} />,
      title: 'UX mapping',
      desc: 'Claude identifies which routes and UI components are affected and what changed from a user\'s perspective.',
    },
    {
      num: '03',
      icon: <Globe size={24} />,
      title: 'Browser recon',
      desc: 'A headless browser visits affected routes, discovers interactive elements, and logs its findings.',
    },
    {
      num: '04',
      icon: <Video size={24} />,
      title: 'Record',
      desc: 'Playwright records the walkthrough script with smooth cursor movement. ffmpeg burns in annotations.',
    },
  ]

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          className="text-center mb-20"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.p variants={fadeInUp} className="text-xs font-semibold tracking-widest text-slate-500 uppercase mb-3">
            Under the hood
          </motion.p>
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent"
          >
            Four steps, zero config
          </motion.h2>
        </motion.div>

        {/* Stepper */}
        <div className="relative" ref={lineRef}>
          {/* Connecting line */}
          <div className="hidden md:block absolute top-[40px] left-[12.5%] right-[12.5%] h-px bg-slate-800 overflow-hidden">
            <motion.div
              className="h-full bg-blue-500/50 origin-left"
              initial={{ scaleX: 0 }}
              animate={lineControls}
              transition={{ duration: 1, ease: 'easeInOut' }}
            />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-10 md:gap-6 relative">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                className="flex flex-col items-center text-center"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ delay: 1 + i * 0.15, duration: 0.5, ease: 'easeOut' }}
              >
                {/* Icon */}
                <div className="text-blue-400 mb-4">{step.icon}</div>

                {/* Number circle */}
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-blue-400 mb-5 bg-[#04070F] z-10 relative"
                  style={{ border: '2px solid #3B82F6' }}
                >
                  {step.num}
                </div>

                <h3 className="font-semibold text-white mb-2">{step.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

Scroll to the section. The connecting line fills left-to-right over 1s. After 1s, the four step nodes stagger in with icons, numbers, and descriptions.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: How It Works stepper with animated connecting line"
```

---

## Task 7: Feature Grid section

**Files:**
- Modify: `app/page.tsx` — replace `function FeatureGrid() { return null }`

- [ ] **Step 1: Replace the FeatureGrid placeholder**

Find `function FeatureGrid() { return null }` and replace with:

```tsx
function FeatureGrid() {
  const features = [
    {
      icon: <Key size={22} />,
      color: '#3B82F6',
      title: 'No API key',
      desc: 'Uses your existing Claude Code session.',
    },
    {
      icon: <Lock size={22} />,
      color: '#6366F1',
      title: 'Auth-aware',
      desc: 'Configure login steps in .prghostrc.json. Protected routes work.',
    },
    {
      icon: <Layers size={22} />,
      color: '#8B5CF6',
      title: 'Any stack',
      desc: 'Next.js, Remix, Vue, Rails. If it has a URL, it works.',
    },
    {
      icon: <Sliders size={22} />,
      color: '#3B82F6',
      title: 'Editable scripts',
      desc: 'Review and tweak the generated script before recording.',
    },
    {
      icon: <MessageSquare size={22} />,
      color: '#6366F1',
      title: 'Annotation overlays',
      desc: 'Step annotations burned into the video via ffmpeg.',
    },
    {
      icon: <Target size={22} />,
      color: '#8B5CF6',
      title: 'Resilient selectors',
      desc: 'Falls back to .first() on ambiguous selectors. No hanging.',
    },
  ]

  return (
    <section className="py-32 px-6">
      <div className="max-w-6xl mx-auto">
        <motion.div
          className="text-center mb-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent"
          >
            Built for real teams
          </motion.h2>
        </motion.div>

        <motion.div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          {features.map((feat, i) => (
            <motion.div
              key={i}
              variants={fadeInUp}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
              className="rounded-2xl p-6"
              style={{
                backgroundColor: '#0D1424',
                border: '1px solid rgba(255,255,255,0.08)',
              }}
            >
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center mb-4"
                style={{ backgroundColor: `${feat.color}20`, color: feat.color }}
              >
                {feat.icon}
              </div>
              <h3 className="font-semibold text-white mb-1.5">{feat.title}</h3>
              <p className="text-slate-400 text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

Scroll to the section. Six cards appear in a 3×2 grid with staggered fade-in. Each card lifts on hover with spring physics.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Feature Grid with 6 cards and hover lift"
```

---

## Task 8: Get Started section

**Files:**
- Modify: `app/page.tsx` — replace `function GetStarted() { return null }`

- [ ] **Step 1: Replace the GetStarted placeholder**

Find `function GetStarted() { return null }` and replace with:

```tsx
function CopyBlock({ code, label }: { code: string; label?: string }) {
  const [copied, setCopied] = useState(false)

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className="rounded-xl p-4 font-mono text-sm relative group"
      style={{ backgroundColor: '#070d1a', border: '1px solid rgba(59,130,246,0.2)' }}
    >
      {label && <p className="text-slate-500 text-xs mb-2">{label}</p>}
      <pre className="text-slate-200 whitespace-pre-wrap break-all">{code}</pre>
      <button
        onClick={handleCopy}
        className="absolute top-3 right-3 p-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
        style={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
        title="Copy"
      >
        <AnimatePresence mode="wait">
          {copied ? (
            <motion.span
              key="check"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="block text-green-400"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M2 7l4 4 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </motion.span>
          ) : (
            <motion.span
              key="copy"
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.5, opacity: 0 }}
              className="block text-slate-400"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <rect x="4" y="4" width="8" height="8" rx="1.5" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M2 10V3a1 1 0 011-1h7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </motion.span>
          )}
        </AnimatePresence>
      </button>
    </div>
  )
}

function GetStarted() {
  const steps = [
    {
      num: '1',
      code: 'npm install -g prghost',
    },
    {
      num: '2',
      label: '# Add .prghostrc.json to your project',
      code: '{ "ai": { "provider": "claude-code" } }',
    },
    {
      num: '3',
      code: 'prg run --pr 42 --repo your/repo --base-url http://localhost:3000',
    },
  ]

  return (
    <section id="get-started" className="py-32 px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          className="flex flex-col items-center text-center gap-8"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={stagger}
        >
          {/* Ghost logo */}
          <motion.div variants={fadeInUp}>
            <GhostLogo size={72} float />
          </motion.div>

          <motion.h2
            variants={fadeInUp}
            className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-white via-blue-200 to-blue-400 bg-clip-text text-transparent"
          >
            Start in 60 seconds
          </motion.h2>
        </motion.div>

        {/* Steps */}
        <div className="mt-12 space-y-5">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              className="flex gap-4 items-start"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: i * 0.15, duration: 0.5, ease: 'easeOut' }}
            >
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold text-blue-400 shrink-0 mt-1"
                style={{ border: '2px solid #3B82F6', backgroundColor: '#04070F' }}
              >
                {step.num}
              </div>
              <div className="flex-1">
                <CopyBlock code={step.code} label={step.label} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTAs */}
        <motion.div
          className="flex items-center gap-4 justify-center mt-10 flex-wrap"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ delay: 0.5, duration: 0.5 }}
        >
          <motion.a
            href="https://github.com/l-mendez/prghost"
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3 rounded-xl font-semibold text-white"
            style={{ border: '1px solid rgba(255,255,255,0.3)' }}
            whileHover={{ backgroundColor: 'rgba(255,255,255,0.05)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            View on GitHub
          </motion.a>
          <motion.a
            href="#"
            className="px-6 py-3 rounded-xl font-semibold text-white bg-blue-500"
            whileHover={{ scale: 1.03, boxShadow: '0 0 30px rgba(59,130,246,0.4)' }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            Read the Docs
          </motion.a>
        </motion.div>

        <motion.p
          className="text-center text-slate-500 text-sm mt-6"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.7 }}
        >
          Requires Claude Code ≥ 2.0 to be installed and authenticated.
        </motion.p>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify in browser**

Scroll to the section. Ghost logo floats. Three steps slide in from the left with stagger. Code blocks show a copy button on hover; clicking copies and shows a checkmark. Both CTA buttons visible.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Get Started section with animated steps and copy buttons"
```

---

## Task 9: Footer

**Files:**
- Modify: `app/page.tsx` — replace `function Footer() { return null }`

- [ ] **Step 1: Replace the Footer placeholder**

Find `function Footer() { return null }` and replace with:

```tsx
function Footer() {
  return (
    <footer
      className="py-8 px-6"
      style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
    >
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        {/* Logo + wordmark */}
        <div className="flex items-center gap-2">
          <GhostLogo size={24} />
          <span className="font-semibold text-[#F8FAFC] text-sm">PR Ghost</span>
        </div>

        {/* Copyright */}
        <p className="text-slate-500 text-sm">© 2026 PR Ghost</p>

        {/* Built with */}
        <div className="flex items-center gap-1.5 text-slate-500 text-sm">
          <span>Built with Claude Code</span>
          <Sparkles size={14} className="text-blue-400" />
        </div>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Verify in browser**

Footer appears at bottom with logo + wordmark on left, copyright centered, "Built with Claude Code" + sparkle on right.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: Footer"
```

---

## Task 10: Static export build verification

**Files:**
- No code changes — verification only

- [ ] **Step 1: Run TypeScript check**

```bash
npx tsc --noEmit
```

Expected: No type errors.

- [ ] **Step 2: Run production build**

```bash
npm run build
```

Expected: Build succeeds. `out/` directory created with `index.html` and static assets. No warnings about server-only APIs.

If build fails with an error about `useInView` or other Framer Motion APIs needing a browser, ensure `'use client'` is at the top of `app/page.tsx`.

If build fails with `Error: Dynamic server usage`, confirm `next.config.ts` has `output: 'export'`.

- [ ] **Step 3: Serve and verify the static build**

```bash
npx serve out
```

Open `http://localhost:3000` (or the port shown). Verify the full page renders correctly from the static export.

- [ ] **Step 4: Final commit**

```bash
git add -A
git commit -m "chore: verify static export builds cleanly"
```

---

## Self-Review Checklist

### Spec coverage

| Spec requirement | Task |
|---|---|
| Global animated background orbs | Task 2 — `AnimatedBackground` |
| Navbar slide-down, blur, copy pill with AnimatePresence | Task 3 |
| Hero badge pulsing dot | Task 4 |
| Hero headline underline draw-in scaleX | Task 4 |
| Hero terminal typewriter 400ms + 30ms stagger + blinking cursor | Task 4 |
| Hero scroll indicator bounce | Task 4 |
| Ghost logo 64px float in hero | Task 4 |
| Use cases mutual dimming on hover | Task 5 |
| CLI mini-terminal line reveal on viewport | Task 5 — `MiniTerminal` |
| YAML block line-by-line reveal with syntax highlight | Task 5 — `YamlBlock` |
| Skill block JSON + conversation typing | Task 5 — `SkillBlock` |
| How It Works connecting line scaleX fill | Task 6 |
| Step nodes stagger after line | Task 6 |
| Feature cards lift on hover | Task 7 |
| Get Started steps slide from left | Task 8 |
| Ghost logo float in get-started | Task 8 |
| Copy buttons on code blocks | Task 8 — `CopyBlock` |
| Footer single row layout | Task 9 |
| Static export `output: 'export'` | Task 1 |
| GitHub links to `https://github.com/l-mendez/prghost` | Tasks 3, 8 |
| "Get Started →" scrolls to `#get-started` | Task 4 (href) + Task 8 (id) |

All 20 animation checklist items from the spec are covered. No gaps found.
