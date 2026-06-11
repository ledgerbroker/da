function SectionBadge({ icon, label }: { icon: React.ReactNode; label: string }) {
  return (
    <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-[#2a2a30] bg-[#141416] text-xs font-semibold tracking-widest text-[#9ca3af] uppercase">
      {icon}
      {label}
    </div>
  )
}

function ProfileCard({ name, status, tag, color }: { name: string; status: string; tag?: string; color: string }) {
  return (
    <div
      className="flex items-center gap-3 px-4 py-3 rounded-2xl min-w-[220px]"
      style={{ background: 'rgba(20,20,22,0.9)', border: '1px solid #2a2a30' }}
    >
      <div className="w-10 h-10 rounded-full shrink-0" style={{ background: color }} />
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-white truncate">{name}</p>
        <p className="text-xs text-[#6b7280] truncate">{status}</p>
      </div>
      {tag && (
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-[#4ade80]/20 text-[#4ade80] shrink-0">
          {tag}
        </span>
      )}
    </div>
  )
}

export function ProfileWidgetsSection() {
  return (
    <section className="relative py-40 overflow-hidden">
      {/* Floating cards — blurred top row */}
      <div className="pointer-events-none absolute top-0 left-0 right-0 flex justify-between items-start px-8 opacity-40 blur-[2px] select-none">
        <ProfileCard name="ghostbyte" status="Visual Studio Code — Editing code" tag="FOLLOW" color="#6366f1" />
        <ProfileCard name="The Octocat" status="9 following • 1 followers" tag="VIEW PROFILE" color="#1f2937" />
      </div>

      {/* Center text */}
      <div className="relative z-10 flex flex-col items-center gap-5 text-center px-4">
        <SectionBadge
          icon={
            <svg width="12" height="12" viewBox="0 0 24 24" fill="#4ade80">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
            </svg>
          }
          label="Profile Widgets"
        />
        <h2 className="text-5xl md:text-6xl font-extrabold tracking-tight leading-[1.1] max-w-2xl text-balance">
          Bring your profile <span className="text-[#4ade80]">to life.</span>
        </h2>
        <p className="text-[#9ca3af] text-lg max-w-xl leading-relaxed">
          Drop in live widgets — your favourite song, your Valorant rank, your GitHub stats,
          your Discord presence and more. They keep themselves up to date, so your page always
          feels alive.
        </p>
      </div>

      {/* Floating cards — blurred bottom row */}
      <div className="pointer-events-none absolute bottom-0 left-0 right-0 flex justify-between items-end px-8 opacity-40 blur-[2px] select-none">
        <ProfileCard name="TwitchDev" status="Chatting" tag="VIEW CHANNEL" color="#9333ea" />
        <ProfileCard name="yourname.gg" status="Level 24 • 71 rep" tag="VIEW PROFILE" color="#4ade80" />
        <ProfileCard name="Notch" status="Notch" tag="VIEW DEMO" color="#374151" />
      </div>
    </section>
  )
}
