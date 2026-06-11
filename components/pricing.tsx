export default function Pricing() {
  return (
    <section className="max-w-5xl mx-auto px-6 py-24 space-y-12">
      <div className="text-center space-y-4">
        <h2 className="text-5xl md:text-6xl font-bold text-foreground">Start free, upgrade when you want.</h2>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Build your profile for free. Add everything you need, then upgrade when you're ready for advanced features.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Plan */}
        <div className="p-8 rounded border border-border bg-card/50 space-y-6">
          <div>
            <p className="text-sm font-semibold text-primary tracking-widest mb-3">FREE</p>
            <h3 className="text-2xl font-bold text-foreground">Free forever</h3>
            <p className="text-muted-foreground text-sm mt-2">Everything you need to get started</p>
          </div>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">One profile link</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">Basic widgets</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">Simple analytics</span>
            </li>
          </ul>

          <button className="w-full py-3 border border-border text-foreground font-medium rounded hover:bg-card transition-colors">
            Get Started
          </button>
        </div>

        {/* Premium Plan */}
        <div className="p-8 rounded border border-primary bg-card space-y-6 relative">
          <div className="absolute top-4 right-4 px-3 py-1 bg-primary text-primary-foreground text-xs font-semibold rounded">
            POPULAR
          </div>
          <div>
            <p className="text-sm font-semibold text-primary tracking-widest mb-3">PREMIUM</p>
            <h3 className="text-2xl font-bold text-foreground">Premium plans</h3>
            <p className="text-muted-foreground text-sm mt-2">Everything plus advanced features</p>
          </div>

          <ul className="space-y-3">
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">All free features</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">Custom domain</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">Advanced analytics</span>
            </li>
            <li className="flex items-start gap-3">
              <span className="text-primary mt-1">✓</span>
              <span className="text-sm text-foreground">Priority support</span>
            </li>
          </ul>

          <button className="w-full py-3 bg-primary text-primary-foreground font-medium rounded hover:opacity-90 transition-opacity">
            Upgrade Now
          </button>
        </div>
      </div>
    </section>
  )
}
