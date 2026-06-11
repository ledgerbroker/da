export default function Features() {
  const features = [
    {
      icon: '⚡',
      title: 'Optymalizacja FPS',
      description: 'Zwiększ liczbę klatek na sekundę i zmniejsz lag z profesjonalnymi technikami i konfiguracją sprzętu.',
    },
    {
      icon: '🎮',
      title: 'Szkolenia Competitywne',
      description: 'Nauka od doświadczonych graczy o strategiach, mikropodejściach i decyzjach taktycznych.',
    },
    {
      icon: '🔧',
      title: 'Konfiguracja Sterowników',
      description: 'Optimalna konfiguracja DPI, czułości myszy, ustawień graficznych i zaawansowanych opcji gry.',
    },
    {
      icon: '📊',
      title: 'Analiza Rozgrywki',
      description: 'Szczegółowe recenzje demo, analiza błędów i rekomendacje do poprawy wydajności.',
    },
    {
      icon: '💻',
      title: 'Audyt Sprzętu',
      description: 'Sprawdzenie specyfikacji komputera i rekomendacje do upgradu dla optymalnej wydajności.',
    },
    {
      icon: '🏆',
      title: 'Wsparcie 24/7',
      description: 'Dostęp do naszego zespołu ekspertów dostępny całodobowo dla wsparcia i pytań.',
    },
  ]

  return (
    <section className="relative py-20 px-6 overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              Usługi Premium
            </span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Kompletne rozwiązanie dla każdego gracza, od rekreacyjnych do profesjonalnych esportowców.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={index}
              className="p-6 rounded-xl border border-primary/30 bg-card/50 backdrop-blur-sm hover:border-primary/60 hover:bg-card/80 transition-all duration-300 group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-foreground mb-2">{feature.title}</h3>
              <p className="text-muted-foreground text-sm leading-relaxed">{feature.description}</p>

              {/* Subtle glow effect on hover */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/0 via-primary/10 to-accent/0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10"></div>
            </div>
          ))}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute top-40 right-20 w-64 h-64 bg-secondary/5 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-20 left-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl -z-10"></div>
    </section>
  )
}
