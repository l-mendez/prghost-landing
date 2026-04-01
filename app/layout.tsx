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
