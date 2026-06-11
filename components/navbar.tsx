'use client'

import { useState } from 'react'

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      <div className="mx-auto max-w-5xl px-4 py-3">
        <div
          className="flex items-center justify-between rounded-2xl px-4 py-2.5"
          style={{ background: 'rgba(20,20,22,0.85)', backdropFilter: 'blur(12px)', border: '1px solid #2a2a30' }}
        >
          {/* Logo */}
          <a href="/" className="flex items-center gap-2 shrink-0">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="#4ade80" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2C7.03 2 3 6.03 3 11v7.5c0 .83.67 1.5 1.5 1.5.55 0 1.03-.3 1.29-.74l.71-1.26.71 1.26c.26.44.74.74 1.29.74s1.03-.3 1.29-.74l.71-1.26.71 1.26c.26.44.74.74 1.29.74s1.03-.3 1.29-.74l.71-1.26.71 1.26c.26.44.74.74 1.29.74.83 0 1.5-.67 1.5-1.5V11c0-4.97-4.03-9-9-9z" />
            </svg>
            <span className="font-bold text-white text-[15px]">yourname.gg</span>
          </a>

          {/* Center nav */}
          <nav className="hidden md:flex items-center gap-7">
            {['Help Center', 'Discord', 'Leaderboard', 'Pricing'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-sm text-[#9ca3af] hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {/* Cart icon */}
            <button
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-[#2a2a30] text-[#9ca3af] hover:text-white hover:border-[#4a4a55] transition-colors"
              aria-label="Cart"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z" />
                <line x1="3" y1="6" x2="21" y2="6" />
                <path d="M16 10a4 4 0 01-8 0" />
              </svg>
            </button>

            {/* Settings icon */}
            <button
              className="hidden md:flex items-center justify-center w-9 h-9 rounded-full border border-[#2a2a30] text-[#9ca3af] hover:text-white hover:border-[#4a4a55] transition-colors"
              aria-label="Settings"
            >
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <circle cx="12" cy="12" r="3" />
                <path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-4 0v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06A1.65 1.65 0 004.68 15a1.65 1.65 0 00-1.51-1H3a2 2 0 010-4h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06A1.65 1.65 0 009 4.68a1.65 1.65 0 001-1.51V3a2 2 0 014 0v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06A1.65 1.65 0 0019.4 9a1.65 1.65 0 001.51 1H21a2 2 0 010 4h-.09a1.65 1.65 0 00-1.51 1z" />
              </svg>
            </button>

            {/* Log in */}
            <a
              href="#"
              className="flex items-center px-5 py-2 rounded-full border border-[#4ade80] text-[#4ade80] text-sm font-medium hover:bg-[#4ade80] hover:text-[#0d0d0f] transition-colors"
            >
              Log in
            </a>

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileOpen(!mobileOpen)}
              className="md:hidden text-[#9ca3af] hover:text-white transition-colors ml-1"
              aria-label="Menu"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                <line x1="3" y1="6" x2="21" y2="6" />
                <line x1="3" y1="12" x2="21" y2="12" />
                <line x1="3" y1="18" x2="21" y2="18" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        {mobileOpen && (
          <div
            className="mt-2 rounded-2xl px-4 py-4 flex flex-col gap-3"
            style={{ background: 'rgba(20,20,22,0.95)', border: '1px solid #2a2a30' }}
          >
            {['Help Center', 'Discord', 'Leaderboard', 'Pricing'].map((item) => (
              <a key={item} href="#" className="text-sm text-[#9ca3af] hover:text-white py-1 transition-colors">
                {item}
              </a>
            ))}
          </div>
        )}
      </div>
    </header>
  )
}
