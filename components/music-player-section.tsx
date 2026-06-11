function SectionBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a30] bg-[#141416] text-xs font-semibold tracking-widest text-[#9ca3af] uppercase">
      {icon}
      {label}
    </div>
  )
}

function FeatureItem({ icon, title, desc }: { icon: React.ReactNode; title: string; desc: string }) {
  return (
    <div className="flex items-start gap-4">
      <div className="flex items-center justify-center w-10 h-10 rounded-xl shrink-0" style={{ background: '#1e1e22', border: '1px solid #2a2a30' }}>
        {icon}
      </div>
      <div>
        <p className="text-[15px] font-semibold text-white">{title}</p>
        <p className="text-sm text-[#6b7280] mt-0.5">{desc}</p>
      </div>
    </div>
  )
}

function MusicPlayerMock() {
  return (
    <div className="rounded-2xl overflow-hidden w-full max-w-sm" style={{ background: '#1a1a1e', border: '1px solid #2a2a30' }}>
      {/* Player header */}
      <div className="flex items-center gap-3 p-4">
        <div className="w-14 h-14 rounded-xl shrink-0 bg-[#2a2a30]" />
        <div className="flex-1 min-w-0">
          <p className="text-sm font-semibold text-white truncate">How U Feel</p>
          <p className="text-xs text-[#6b7280]">Destroy Lonely</p>
        </div>
      </div>

      {/* Controls */}
      <div className="px-4 pb-2 flex items-center gap-3">
        <button className="text-[#6b7280] hover:text-white transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 6h2v12H6zm3.5 6l8.5 6V6z" />
          </svg>
        </button>
        <button className="w-9 h-9 rounded-full bg-white flex items-center justify-center hover:scale-105 transition-transform">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="#0d0d0f">
            <path d="M8 5v14l11-7z" />
          </svg>
        </button>
        <button className="text-[#6b7280] hover:text-white transition-colors">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
            <path d="M6 18l8.5-6L6 6v12zm2-8.14L11.03 12 8 14.14V9.86zm7-3.86h2v12h-2z" />
          </svg>
        </button>
      </div>

      {/* Progress bar */}
      <div className="px-4 pb-3 flex items-center gap-2">
        <span className="text-[10px] text-[#6b7280]">0:00</span>
        <div className="flex-1 h-1 rounded-full bg-[#2a2a30]">
          <div className="w-0 h-full rounded-full bg-[#4ade80]" />
        </div>
        <span className="text-[10px] text-[#6b7280]">3:53</span>
      </div>

      {/* Lyrics */}
      <div className="px-4 pb-4 flex flex-col gap-1">
        <p className="text-[13px] text-[#6b7280] text-center">...</p>
        <p className="text-[13px] text-white text-center font-medium">And you shine brighter than the stars</p>
        <p className="text-[13px] text-[#4b5563] text-center">All I rock is flawless diamonds</p>
      </div>
    </div>
  )
}

export function MusicPlayerSection() {
  return (
    <section className="py-32 px-4">
      <div className="max-w-5xl mx-auto grid md:grid-cols-2 gap-20 items-center">
        {/* Left: text */}
        <div className="flex flex-col gap-8">
          <SectionBadge
            icon={
              <svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80">
                <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
              </svg>
            }
            label="Music Player"
          />

          <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] text-balance">
            Your soundtrack, <span className="text-[#4ade80]">built in.</span>
          </h2>

          <p className="text-[#9ca3af] text-lg leading-relaxed">
            Add your favourite tracks and let visitors press play right on your profile —
            with a beautiful player that matches your colors.
          </p>

          <div className="flex flex-col gap-5">
            <FeatureItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z" />
                </svg>
              }
              title="Synced lyrics"
              desc="Line-by-line lyrics that light up in time with the song."
            />
            <FeatureItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#4ade80">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                </svg>
              }
              title="Cover-art backdrop"
              desc="The artwork blurs softly into the player background."
            />
            <FeatureItem
              icon={
                <svg width="16" height="16" viewBox="0 0 24 24" fill="#4ade80">
                  <path d="M10.59 9.17L5.41 4 4 5.41l5.17 5.17 1.42-1.41zM14.5 4l2.04 2.04L4 18.59 5.41 20 17.96 7.46 20 9.5V4h-5.5zm.33 9.41l-1.41 1.41 3.13 3.13L14.5 20H20v-5.5l-2.04 2.04-3.13-3.13z" />
                </svg>
              }
              title="Shuffle & loop"
              desc="Queue several songs, shuffle the order or loop your favourite."
            />
          </div>
        </div>

        {/* Right: mock player */}
        <div className="flex justify-center md:justify-end">
          <MusicPlayerMock />
        </div>
      </div>
    </section>
  )
}
