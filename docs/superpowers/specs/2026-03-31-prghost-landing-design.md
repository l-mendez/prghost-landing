# PR Ghost Landing Page — Design Spec

**Date:** 2026-03-31  
**Status:** Approved

---

## Overview

A single-page marketing landing page for PR Ghost, a CLI tool that automatically generates video walkthroughs of GitHub pull requests using Claude Code. Fully static export, no backend.

---

## Stack

| Layer | Choice |
|---|---|
| Framework | Next.js 15 App Router |
| Language | TypeScript |
| Styles | Tailwind CSS v4 |
| Components | shadcn/ui |
| Animation | Framer Motion |
| Icons | lucide-react |
| Output | `output: 'export'` (fully static) |

**File structure:** Single `app/page.tsx` with all section components defined as inline functions. No separate component files.

---

## Design System

### Palette

| Token | Value |
|---|---|
| Background | `#04070F` |
| Surface | `#0D1424` |
| Border | `rgba(255,255,255,0.08)` |
| Primary blue | `#3B82F6` |
| Blue glow | `#60A5FA` |
| Accent indigo | `#6366F1` |
| Accent violet | `#8B5CF6` |
| White | `#F8FAFC` |
| Muted text | `#64748B` |
| Green (success) | `#4ADE80` |
| Amber (code) | `#F59E0B` |

### Typography

Font: **Inter**. Display headlines use a gradient: `from-white via-blue-200 to-blue-400`, `bg-clip-text text-transparent`.

### Motion Principles

- **fadeInUp**: `y: 30 → 0`, `opacity: 0 → 1`, ease `"easeOut"`, duration `0.6s`
- **Stagger children**: `0.1s` apart via `staggerChildren` in variants
- **Scroll triggers**: `whileInView` with `once: true`, `viewport: { margin: "-80px" }`
- **Interactive cards**: `whileHover={{ y: -4, scale: 1.01 }}`, spring `{ stiffness: 300, damping: 20 }`
- **Ghost float**: `animate={{ y: [0, -8, 0] }}`, infinite, 3s ease-in-out loop (hero + get-started only)

### Global Background

Two large radial gradient orbs — `position: fixed`, `z-index: -1`, `filter: blur(120px)`, `pointer-events: none`:
- **Top-left orb**: `#3B82F6`, 40% opacity, slow 8s drift loop
- **Bottom-right orb**: `#6366F1`, 30% opacity, slow 8s drift loop (offset phase)

---

## Logo

Inline SVG ghost silhouette. Fill: linear gradient `#3B82F6 → #6366F1`. Two small white dot eyes.

- Navbar: 36×36, no float animation
- Hero: 64×64, animated float (`y: [0, -8, 0]`, infinite)
- Get Started section: large, animated float

---

## Section 1 — Navbar

**Behavior:** Sticky top, `backdrop-blur-md`, `bg-[#04070F]/80`, bottom border `rgba(255,255,255,0.06)`.

**Entrance:** `motion.nav` with `initial={{ y: -20, opacity: 0 }}`, `animate={{ y: 0, opacity: 1 }}` on mount.

**Left:** Ghost logo (36px, no float) + "PR Ghost" wordmark, white, semibold.

**Right:**
- "GitHub" link with `Github` lucide icon, muted text, hover → white. Links to `https://github.com/l-mendez/prghost`.
- Install pill: dark surface bg, blue border, monospace, shows `npm i -g prghost`. On click: copies to clipboard, text morphs to "Copied ✓" (green) for 2s then reverts. Uses `AnimatePresence` + `motion.span`.

---

## Section 2 — Hero

**Layout:** Full viewport height (`min-h-screen`), flex column centered, `max-w-4xl mx-auto px-6`.

**Elements (with mount delays):**

1. **Badge** (delay 0): Pill with pulsing blue dot (`scale: [1,1.4,1]`, `opacity: [1,0.6,1]`, infinite 2s) + "Powered by Claude Code"
2. **Headline** (delay 0.1): Two lines — "Every PR deserves / a walkthrough." — `text-6xl md:text-8xl`, bold, white→blue gradient. The word "walkthrough" has a blue underline that draws in via `scaleX: 0 → 1`, `transformOrigin: left`, on mount.
3. **Subheadline** (delay 0.2): `text-lg text-slate-400 max-w-2xl` — "PR Ghost analyzes your diff, explores your running app, and records a narrated video walkthrough — all in one command."
4. **CTAs** (delay 0.3):
   - Primary: filled blue, "Get Started →", `whileHover={{ scale: 1.03 }}`, glow on hover `0 0 30px rgba(59,130,246,0.4)`. Scrolls to `#get-started`.
   - Secondary: transparent, white border, "Watch Example", `whileHover={{ backgroundColor: "rgba(255,255,255,0.05)" }}`. Links to `#`.
5. **Terminal block** (delay 0.4): Dark card `bg-[#0D1424]`, blue-tinted border, `rounded-2xl`, `max-w-2xl mx-auto`. Fake macOS traffic lights (red/yellow/green) at top. Lines appear one-by-one via `useEffect` + `useState` at 400ms intervals. Each line has a 30ms character-by-character typewriter using `motion.span` staggered opacity. Blinking `|` cursor after last revealed line.

   ```
   $ prg run --pr 42 --repo acme/web --base-url http://localhost:3000

     ✔  Analyzed 8 changed files
     ✔  Mapped 3 affected routes, 11 behavior changes
     ✔  Explored 4 pages, found 9 findings
     ✔  Generated script with 31 steps
     ✔  Recorded 94.2s video
     ✔  Video saved to walkthrough.mp4
   ```
   Colors: `$` + command in `#60A5FA`, checkmarks in `#4ADE80`, rest white/slate.

6. **Scroll indicator** (delay 1.2): Bottom center, mouse icon + "Scroll to explore", `animate={{ y: [0, 6, 0] }}` infinite 2s.

---

## Section 3 — Use Cases ("One tool, three workflows")

**Layout:** Full-width `py-32`. Section label "USE CASES", gradient headline, sub-text.

**Cards:** Three large cards in a row (stack on mobile), `bg-[#0D1424]`, colored top-accent border, `rounded-2xl`, `p-8`, `min-h-[480px]`. Shared hover state causes hovered card to `scale: 1.02` and others to `opacity: 0.7`.

### Card 1 — CLI

- Accent: `#3B82F6`
- Icon: `Terminal` (lucide), blue, 28px, in blue-tinted badge
- Title: "CLI — Run it yourself"
- Description: "Point PR Ghost at any branch or PR. One command generates the full video. Works with any dev server."
- Code demo: Animated terminal (same dark style, smaller), lines type in on viewport entry:
  ```
  $ prg run \
      --pr 84 \
      --repo acme/web \
      --base-url http://localhost:3000 \
      --output demo.mp4
  ```
- Tags: `[ CLI ]` `[ Any stack ]` `[ Local ]`

### Card 2 — GitHub Actions

- Accent: `#6366F1`
- Icon: `GitPullRequest` (lucide), indigo, in indigo badge
- Title: "GitHub Actions — On every PR"
- Description: "Drop a workflow file in your repo. PR Ghost runs on every pull request and posts the video as a comment."
- Code demo: YAML with manual syntax highlighting via `<span>`: indigo keys, green string values, amber `${{ }}` expressions. Revealed line-by-line on viewport entry via `AnimatePresence`.
  ```yaml
  name: PR Walkthrough
  on: [pull_request]

  jobs:
    walkthrough:
      runs-on: ubuntu-latest
      steps:
        - uses: actions/checkout@v4
        - name: Generate walkthrough
          uses: l-mendez/prghost-action@v1
          with:
            pr: ${{ github.event.pull_request.number }}
            repo: ${{ github.repository }}
            base-url: https://preview.acme.dev
  ```
- Tags: `[ GitHub Actions ]` `[ Auto-post ]` `[ Preview URLs ]`

### Card 3 — Claude Code Skill

- Accent: `#8B5CF6`
- Icon: Ghost SVG (28px) in violet badge
- Title: "Claude Code Skill — Let your agent use it"
- Description: "Register PR Ghost as a skill in your Claude Code setup. Your coding agent can now generate walkthrough videos on demand, mid-task."
- Code demo: Two parts separated by a line:
  1. Skill registration JSON (keys indigo, strings green)
  2. Mock Claude conversation that types in on viewport entry, with streaming effect on Claude's response lines
- Tags: `[ Claude Code ]` `[ Agent ]` `[ Skill ]`

---

## Section 4 — How It Works

**Label:** "Under the hood" | **Headline:** "Four steps, zero config"

**Layout:** Horizontal stepper with connecting line between nodes. Line fills via `scaleX: 0 → 1` on scroll entry, `transformOrigin: left`, duration 1s. Step nodes stagger in after line animates.

**Steps:**
1. **Diff analysis** — `GitBranch` icon — "Reads the raw diff and categorizes every changed file by type: page, component, style, API route."
2. **UX mapping** — `Map` icon — "Claude identifies which routes and UI components are affected and what changed from a user's perspective."
3. **Browser recon** — `Globe` icon — "A headless browser visits affected routes, discovers interactive elements, and logs its findings."
4. **Record** — `Video` icon — "Playwright records the walkthrough script with smooth cursor movement. ffmpeg burns in annotations."

Each node: numbered circle (blue outline, number in blue), icon above, title + description below.

---

## Section 5 — Feature Grid

**Headline:** "Built for real teams" | Layout: 3×2 grid, same dark surface cards.

| Icon | Title | Description |
|---|---|---|
| `Key` | No API key | Uses your existing Claude Code session. |
| `Lock` | Auth-aware | Configure login steps in `.prghostrc.json`. Protected routes work. |
| `Layers` | Any stack | Next.js, Remix, Vue, Rails. If it has a URL, it works. |
| `Sliders` | Editable scripts | Review and tweak the generated script before recording. |
| `MessageSquare` | Annotation overlays | Step annotations burned into the video via ffmpeg. |
| `Target` | Resilient selectors | Falls back to `.first()` on ambiguous selectors. No hanging. |

Icon colors cycle: blue → indigo → violet → blue → indigo → violet. Cards lift on hover.

---

## Section 6 — Get Started

**Layout:** Dark navy section, centered, `max-w-2xl`. Large ghost logo with animated float.

**Headline:** "Start in 60 seconds"

**Three numbered steps** (slide in from left, staggered):
1. `npm install -g prghost`
2. `# Add .prghostrc.json to your project` + `{ "ai": { "provider": "claude-code" } }`
3. `prg run --pr 42 --repo your/repo --base-url http://localhost:3000`

Each step has a copy button on the code block. Same dark terminal style.

**CTAs:**
- "View on GitHub" — outline button → `https://github.com/l-mendez/prghost`
- "Read the Docs" — filled blue → `#`

**Note:** `text-slate-500 text-sm` — "Requires Claude Code ≥ 2.0 to be installed and authenticated."

---

## Section 7 — Footer

Single row: Ghost logo + "PR Ghost" wordmark (left) | "© 2026 PR Ghost" (center) | "Built with Claude Code" + sparkle icon (right). Top border `rgba(255,255,255,0.06)`, `py-8`.

---

## Animation Checklist

- [ ] Global floating orb background (fixed, z-index -1, 8s animated drift)
- [ ] Navbar slide-down on mount
- [ ] Hero badge pulsing dot
- [ ] Hero headline underline draw-in (scaleX 0→1)
- [ ] Hero terminal typewriter with blinking cursor
- [ ] Scroll indicator bounce
- [ ] Use-case cards mutual dimming on hover
- [ ] YAML/code blocks line-by-line reveal on viewport entry
- [ ] How-it-works connecting line fill on scroll (scaleX)
- [ ] Step nodes stagger after line
- [ ] Feature cards lift on hover
- [ ] Get-started steps slide from left
- [ ] Ghost logo float (hero + get-started section)
- [ ] Copy-to-clipboard pill text swap with AnimatePresence

---

## Links

| Location | URL |
|---|---|
| Navbar GitHub | `https://github.com/l-mendez/prghost` |
| Hero "Get Started →" | Scrolls to `#get-started` |
| Hero "Watch Example" | `#` (placeholder) |
| GitHub Actions `uses:` | `l-mendez/prghost-action@v1` |
| Get Started "View on GitHub" | `https://github.com/l-mendez/prghost` |
| Get Started "Read the Docs" | `#` (placeholder) |
