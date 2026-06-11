export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center pt-32 pb-32">
      <div className="max-w-3xl mx-auto px-6 text-center space-y-12">
        {/* Announcement Banner */}
        <div className="inline-block">
          <a href="#" className="inline-flex items-center gap-2 px-4 py-2 rounded bg-card border border-border/30 hover:border-border/60 transition-colors group">
            <span className="text-xs font-medium text-primary">V2</span>
            <span className="text-xs text-muted-foreground">now released - 25% off everything with code V2OFF</span>
          </a>
        </div>

        {/* Main Heading */}
        <div className="space-y-6">
          <h1 className="text-6xl md:text-7xl font-bold text-foreground leading-tight">
            Make the internet remember you.
          </h1>

          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            One link for everything you do - your profile, projects, socials and more. Claim your name in seconds.
          </p>
        </div>

        {/* Claim Form */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-0 bg-card border border-border rounded max-w-md mx-auto overflow-hidden">
          <div className="flex items-center px-4 py-3 text-muted-foreground text-sm font-medium">
            yourname.gg/
          </div>
          <input
            type="text"
            placeholder="yourname"
            className="flex-1 px-4 py-3 bg-transparent text-foreground placeholder:text-muted-foreground text-sm focus:outline-none border-l border-border"
          />
          <button className="px-6 py-3 bg-primary text-primary-foreground font-medium text-sm hover:opacity-90 transition-opacity border-l border-border">
            Claim
          </button>
        </div>
      </div>
    </section>
  )
}
