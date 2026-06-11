function SectionBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a30] bg-[#141416] text-xs font-semibold tracking-widest text-[#9ca3af] uppercase">
      {icon}
      {label}
    </div>
  )
}

function CheckIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" className="shrink-0">
      <circle cx="12" cy="12" r="10" stroke="#4ade80" strokeWidth="1.5" />
      <path d="M8 12l3 3 5-5" stroke="#4ade80" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

export function PricingSection() {
  const freeFeatures = ['3 profiles', '25 links per profile', '1 GB storage', 'Basic analytics']
  const premiumFeatures = [
    'Everything in Free',
    '5 profiles, extendable with tokens',
    'Animations, custom fonts, cursors & sound effects',
    'Custom profile domains',
    'Priority support',
  ]

  return (
    <section className="py-32 px-4">
      <div className="max-w-4xl mx-auto flex flex-col items-center gap-16">
        {/* Badge + heading */}
        <div className="flex flex-col items-center gap-5 text-center">
          <SectionBadge
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80">
                <path d="M21.41 11.58l-9-9C12.05 2.22 11.55 2 11 2H4c-1.1 0-2 .9-2 2v7c0 .55.22 1.05.59 1.42l9 9c.36.36.86.58 1.41.58s1.05-.22 1.41-.59l7-7c.37-.36.59-.86.59-1.41s-.23-1.06-.59-1.42zM5.5 7C4.67 7 4 6.33 4 5.5S4.67 4 5.5 4 7 4.67 7 5.5 6.33 7 5.5 7z" />
              </svg>
            }
            label="Pricing"
          />
          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] max-w-2xl text-balance">
            Start free, <span className="text-[#4ade80]">upgrade when you want.</span>
          </h2>
          <p className="text-[#9ca3af] text-lg max-w-lg">
            Build your whole page for free. When you&apos;re ready, unlock everything with Premium.
          </p>
        </div>

        {/* Cards */}
        <div className="relative w-full flex items-end justify-center">
          {/* Free card — slightly behind and to the left */}
          <div
            className="absolute left-1/2 -translate-x-[calc(50%+90px)] bottom-0 w-72 rounded-3xl p-6 flex flex-col gap-5 z-0 hidden md:flex"
            style={{ background: '#141416', border: '1px solid #2a2a30' }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xl font-bold text-white">Free</p>
                <p className="text-sm text-[#6b7280] mt-0.5">Everything you need to get started.</p>
              </div>
              <p className="text-3xl font-extrabold text-white">€0.00</p>
            </div>
            <button className="w-full py-3 rounded-full border border-[#2a2a30] text-[#9ca3af] text-sm font-semibold hover:border-[#4a4a55] hover:text-white transition-colors">
              Get started
            </button>
            <ul className="flex flex-col gap-3">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-[#d1d5db]">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Premium card — in front, centered */}
          <div
            className="relative z-10 w-full md:w-80 rounded-3xl p-6 flex flex-col gap-5"
            style={{ background: '#141416', border: '1px solid #2a2a30' }}
          >
            {/* Most popular badge */}
            <div className="absolute -top-4 left-1/2 -translate-x-1/2">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#141416] border border-[#4ade80] text-xs font-bold text-[#4ade80]">
                <svg width="10" height="10" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
                Most popular
              </div>
            </div>

            <div className="flex items-start justify-between">
              <div>
                <p className="text-xl font-bold text-white">Premium</p>
                <p className="text-sm text-[#6b7280] mt-0.5">Unlock everything, forever.</p>
              </div>
              <p className="text-3xl font-extrabold text-white">€5.00</p>
            </div>
            <button className="w-full py-3 rounded-full bg-[#4ade80] text-[#0d0d0f] text-sm font-bold hover:bg-[#86efac] transition-colors">
              Go premium
            </button>
            <ul className="flex flex-col gap-3">
              {premiumFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-[#d1d5db]">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          </div>

          {/* Free card mobile — below premium */}
          <div
            className="md:hidden mt-4 w-full rounded-3xl p-6 flex flex-col gap-5"
            style={{ background: '#141416', border: '1px solid #2a2a30' }}
          >
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xl font-bold text-white">Free</p>
                <p className="text-sm text-[#6b7280] mt-0.5">Everything you need to get started.</p>
              </div>
              <p className="text-3xl font-extrabold text-white">€0.00</p>
            </div>
            <button className="w-full py-3 rounded-full border border-[#2a2a30] text-[#9ca3af] text-sm font-semibold">
              Get started
            </button>
            <ul className="flex flex-col gap-3">
              {freeFeatures.map((f) => (
                <li key={f} className="flex items-center gap-3 text-sm text-[#d1d5db]">
                  <CheckIcon />
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
