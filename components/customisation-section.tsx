function SectionBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a30] bg-[#141416] text-xs font-semibold tracking-widest text-[#9ca3af] uppercase">
      {icon}
      {label}
    </div>
  )
}

function ColorSwatch({ color }: { color: string }) {
  return <div className="w-7 h-7 rounded-full shrink-0" style={{ background: color }} />
}

function CustomisationMock() {
  return (
    <div
      className="rounded-2xl overflow-hidden w-full max-w-xs mx-auto"
      style={{ background: '#141416', border: '1px solid #2a2a30' }}
    >
      {/* Header banner */}
      <div className="h-24 w-full" style={{ background: 'linear-gradient(135deg, #166534 0%, #4ade80 100%)' }} />

      {/* Profile */}
      <div className="px-5 pb-5">
        <div className="flex items-end gap-3 -mt-7 mb-4">
          <div className="w-14 h-14 rounded-2xl border-2 border-[#141416] bg-[#4ade80] shrink-0" />
        </div>
        <p className="text-[15px] font-bold text-white">yourname</p>
        <p className="text-xs text-[#6b7280]">yourname.gg</p>

        {/* Color palette row */}
        <div className="mt-4 flex items-center gap-2">
          <ColorSwatch color="#4ade80" />
          <ColorSwatch color="#166534" />
          <ColorSwatch color="#052e16" />
          <ColorSwatch color="#86efac" />
          <ColorSwatch color="#a7f3d0" />
        </div>

        {/* Font sample */}
        <div className="mt-3 flex flex-col gap-1">
          <div className="h-2.5 rounded-full w-3/4 bg-[#2a2a30]" />
          <div className="h-2.5 rounded-full w-1/2 bg-[#2a2a30]" />
        </div>
      </div>
    </div>
  )
}

export function CustomisationSection() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left: mock */}
        <div className="flex justify-center md:justify-start order-2 md:order-1">
          <CustomisationMock />
        </div>

        {/* Right: text */}
        <div className="flex flex-col gap-8 order-1 md:order-2">
          <SectionBadge
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80">
                <path d="M12 3c-4.97 0-9 4.03-9 9s4.03 9 9 9c.83 0 1.5-.67 1.5-1.5 0-.39-.15-.74-.39-1.01-.23-.26-.38-.61-.38-.99 0-.83.67-1.5 1.5-1.5H16c2.76 0 5-2.24 5-5 0-4.42-4.03-8-9-8zm-5.5 9c-.83 0-1.5-.67-1.5-1.5S5.67 9 6.5 9 8 9.67 8 10.5 7.33 12 6.5 12zm3-4C8.67 8 8 7.33 8 6.5S8.67 5 9.5 5s1.5.67 1.5 1.5S10.33 8 9.5 8zm5 0c-.83 0-1.5-.67-1.5-1.5S13.67 5 14.5 5s1.5.67 1.5 1.5S15.33 8 14.5 8zm3 4c-.83 0-1.5-.67-1.5-1.5S16.67 9 17.5 9s1.5.67 1.5 1.5-.67 1.5-1.5 1.5z" />
              </svg>
            }
            label="Customisation"
          />

          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-balance">
            Make it <span className="text-[#4ade80]">yours.</span>
          </h2>

          <p className="text-[#9ca3af] text-lg leading-relaxed">
            Every colour, font, layout and cursor is yours to control. Build a page that
            looks like you — not a template. Premium unlocks even more.
          </p>

          <ul className="flex flex-col gap-3">
            {[
              'Custom colours & gradients',
              'Dozens of fonts to choose from',
              'Animated backgrounds & cursors',
              'Custom profile domain',
            ].map((item) => (
              <li key={item} className="flex items-center gap-3 text-[15px] text-[#d1d5db]">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#4ade80" className="shrink-0">
                  <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41L9 16.17z" />
                </svg>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
