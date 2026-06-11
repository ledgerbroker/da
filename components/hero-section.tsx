'use client'

import { useState } from 'react'

export function HeroSection() {
  const [username, setUsername] = useState('')

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center text-center overflow-hidden px-4">
      {/* Radial glow background */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 60% 50% at 50% 55%, rgba(74,222,128,0.13) 0%, rgba(74,222,128,0.04) 40%, transparent 70%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center gap-7 max-w-3xl">
        {/* V2 Badge */}
        <a
          href="#"
          className="inline-flex items-center gap-2.5 px-3 py-1.5 rounded-full text-sm border border-[#2a2a30] bg-[#141416] hover:border-[#4a4a55] transition-colors"
        >
          <span className="flex items-center gap-1.5 bg-[#4ade80] text-[#0d0d0f] text-xs font-bold px-2 py-0.5 rounded-full">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
            V2
          </span>
          <span className="text-[#9ca3af]">now released - 25% off everything with code V2OFF</span>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6b7280" strokeWidth="2">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </a>

        {/* Heading */}
        <h1 className="text-6xl md:text-7xl lg:text-8xl font-extrabold leading-[1.05] tracking-tight text-balance">
          Make the internet{' '}
          <span className="text-[#4ade80]">remember</span> you.
        </h1>

        {/* Subtitle */}
        <p className="text-lg text-[#9ca3af] max-w-lg leading-relaxed">
          One link for everything you do — your profile, projects, socials and more.
          Claim your name in seconds.
        </p>

        {/* Claim form */}
        <div className="flex items-center w-full max-w-md rounded-full border border-[#2a2a30] bg-[#141416] overflow-hidden">
          <span className="pl-5 pr-3 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0">
            yourname.gg/
          </span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder="yourname"
            className="flex-1 bg-transparent py-3.5 text-sm text-white placeholder-[#4b5563] focus:outline-none min-w-0"
          />
          <button
            className="flex items-center gap-1.5 px-5 py-3.5 rounded-full bg-[#4ade80] text-[#0d0d0f] text-sm font-bold hover:bg-[#86efac] transition-colors shrink-0 mr-0.5"
          >
            Claim
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  )
}
