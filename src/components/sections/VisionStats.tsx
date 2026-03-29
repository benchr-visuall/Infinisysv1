// DATA
const visionData = {
  title: 'Transformer vos défis en opportunités',
  content:
    "L'ère digitale impose une exigence sans faille. Infinisys fusionne expertise technique et créativité pour booster votre croissance. Nous ne nous contentons pas de vous accompagner ; nous éclairons votre avenir numérique.",
}

const statsData = [
  { id: '1', value: '87%', text: 'des consommateurs débutent leur recherche en ligne.' },
  {
    id: '2',
    value: '82%',
    text: 'de confiance supplémentaire pour les entreprises possédant un site web professionnel.',
  },
  {
    id: '3',
    value: '64%',
    text: 'des PME investissant dans le SEO constatent une croissance accélérée.',
  },
] as const

// PRESENTATION
export function VisionStats() {
  return (
    <section id="vision" className="bg-background py-24">
      <div className="container mx-auto px-4">
        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Vision Text */}
          <div className="max-w-2xl">
            <h2 className="text-foreground mb-6 text-3xl leading-tight font-bold md:text-4xl">
              {visionData.title}
            </h2>
            <p className="text-foreground/70 text-lg leading-relaxed md:text-xl">
              {visionData.content}
            </p>
          </div>

          {/* Stats Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2">
            {statsData.map((stat, idx) => (
              <div
                key={stat.id}
                className={`border-brand-silver/20 bg-foreground/5 hover:bg-foreground/10 rounded-2xl border p-8 transition-colors ${
                  idx === 2 ? 'sm:col-span-2' : ''
                }`}
              >
                <div className="text-brand-azure mb-4 text-4xl font-black md:text-5xl">
                  {stat.value}
                </div>
                <p className="text-foreground/80 text-sm font-medium md:text-base">{stat.text}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
