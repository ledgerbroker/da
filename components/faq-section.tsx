'use client'

import { useState } from 'react'

function SectionBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a30] bg-[#141416] text-xs font-semibold tracking-widest text-[#9ca3af] uppercase">
      {icon}
      {label}
    </div>
  )
}

const FAQS = [
  {
    q: 'What is yourname.gg?',
    a: 'yourname.gg is a bio-link platform that lets you build a beautiful, fully customisable profile page. Share one link that connects to everything you do — your socials, projects, music, and more.',
  },
  {
    q: 'Is it really free?',
    a: 'Yes. The Free plan lets you build a complete profile with up to 3 profiles, 25 links per profile, and 1 GB of storage — no credit card required.',
  },
  {
    q: 'What do I get with Premium?',
    a: 'Premium unlocks animations, custom fonts, cursors and sound effects, custom profile domains, 5 profiles extendable with tokens, and priority support — all for €5.00.',
  },
  {
    q: 'Can I use my own domain?',
    a: 'Yes! With Premium you can connect a custom domain so your profile lives at e.g. yourname.com instead of yourname.gg/yourname.',
  },
  {
    q: 'How do I claim my username?',
    a: 'Just type your desired username in the claim box at the top of this page and click Claim. If it\'s available, you\'ll be guided through a quick sign-up.',
  },
]

function FaqItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false)

  return (
    <div className="border-b border-[#2a2a30]">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 py-5 text-left"
      >
        <span className="text-[15px] font-semibold text-white">{q}</span>
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#6b7280"
          strokeWidth="2"
          strokeLinecap="round"
          className={`shrink-0 transition-transform duration-200 ${open ? 'rotate-180' : ''}`}
        >
          <polyline points="6 9 12 15 18 9" />
        </svg>
      </button>
      {open && (
        <p className="pb-5 text-sm text-[#9ca3af] leading-relaxed">{a}</p>
      )}
    </div>
  )
}

export function FaqSection() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-2xl mx-auto flex flex-col items-center gap-12">
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z" />
              </svg>
            }
            label="FAQ"
          />
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-balance">
            Questions? <span className="text-[#4ade80]">We&apos;ve got answers.</span>
          </h2>
          <p className="text-[#9ca3af] text-lg">
            Everything you might be wondering about yourname.gg.
          </p>
        </div>

        <div className="w-full">
          {FAQS.map((item) => (
            <FaqItem key={item.q} q={item.q} a={item.a} />
          ))}
        </div>
      </div>
    </section>
  )
}
