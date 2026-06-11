export default function Sections() {
  const sections = [
    {
      id: 1,
      label: 'PROFILE WIDGETS',
      title: 'Bring your profile to life.',
      description: 'Drop in live widgets - your favourite song, your game rank, your GitHub stats, your Discord presence and more. They keep themselves up to date, so your page always feels alive.',
    },
    {
      id: 2,
      label: 'MUSIC PLAYER',
      title: 'Your soundtrack, built in.',
      description: 'Add your favourite tracks and let visitors press play right on your profile - with a beautiful player that matches your colors.',
      features: [
        { title: 'Synced lyrics', description: 'Line-by-line lyrics that light up in time with the song.' },
        { title: 'Cover-art backdrop', description: 'The artwork blurs softly into the player background.' },
        { title: 'Shuffle & loop', description: 'Queue several songs, shuffle the order or loop your favourite.' },
      ],
    },
    {
      id: 3,
      label: 'CUSTOM DOMAIN',
      title: 'Make it yours.',
      description: 'Connect your own domain in seconds. Your link, your rules.',
    },
    {
      id: 4,
      label: 'ANALYTICS',
      title: 'See who visits.',
      description: 'Track visits, clicks, and engagement with built-in analytics. Know who&apos;s interested in you.',
    },
  ]

  return (
    <div className="space-y-24 pb-24">
      {sections.map((section, idx) => (
        <section key={section.id} className="max-w-5xl mx-auto px-6">
          <div className={`flex flex-col gap-12 ${idx % 2 === 1 ? 'md:flex-row-reverse' : 'md:flex-row'}`}>
            {/* Content */}
            <div className="flex-1 flex flex-col justify-center space-y-6">
              <div>
                <p className="text-xs font-semibold text-primary tracking-widest mb-2">{section.label}</p>
                <h2 className="text-4xl md:text-5xl font-bold text-foreground leading-tight">{section.title}</h2>
              </div>

              <p className="text-base text-muted-foreground leading-relaxed max-w-lg">{section.description}</p>

              {section.features && (
                <ul className="space-y-4 pt-4">
                  {section.features.map((feature, i) => (
                    <li key={i} className="space-y-1">
                      <p className="text-sm font-semibold text-foreground">{feature.title}</p>
                      <p className="text-sm text-muted-foreground">{feature.description}</p>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {/* Visual Placeholder */}
            <div className="flex-1 flex items-center justify-center">
              <div className="w-full aspect-square max-w-sm bg-card border border-border rounded flex items-center justify-center">
                <p className="text-muted-foreground text-sm">Visual</p>
              </div>
            </div>
          </div>
        </section>
      ))}
    </div>
  )
}
