// DATA
const aboutContent = {
  title: 'À Propos',
  text: "Agence digitale basée sur le bassin Annécien, Infinisys aide les entreprises à booster leur présence en ligne et à sécuriser leur infrastructure. Notre mission : fusionner la robustesse de l'informatique et la finesse du digital pour des résultats concrets.",
}

// PRESENTATION
export function About() {
  return (
    <section className="bg-brand-night relative overflow-hidden py-32 text-center text-white">
      {/* Tech-inspired grid background */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff0a_1px,transparent_1px),linear-gradient(to_bottom,#ffffff0a_1px,transparent_1px)] bg-[size:40px_40px]"></div>

      {/* Glowing orbs */}
      <div className="bg-brand-azure/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full blur-[100px]"></div>
      <div className="bg-brand-silver/10 pointer-events-none absolute right-1/4 bottom-0 h-96 w-96 rounded-full blur-[100px]"></div>

      <div className="relative z-10 container mx-auto max-w-4xl px-4">
        <div className="border-brand-silver/20 text-brand-silver mb-8 inline-block rounded-full border bg-white/5 px-4 py-1.5 text-sm font-semibold tracking-wider uppercase backdrop-blur-sm">
          {aboutContent.title}
        </div>
        <h2 className="mb-8 text-3xl leading-tight font-black tracking-tight md:text-5xl lg:text-6xl">
          Fusionner la <span className="text-white/50">robustesse</span> IT
          <br />
          et la <span className="text-brand-azure">finesse</span> digitale.
        </h2>
        <p className="text-brand-silver/90 mx-auto max-w-3xl text-xl leading-relaxed font-medium md:text-2xl">
          {aboutContent.text}
        </p>
      </div>
    </section>
  )
}
