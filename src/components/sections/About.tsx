import { Sparkles } from 'lucide-react'

// DATA
const aboutContent = {
  title: 'À Propos',
  text: "Agence digitale basée sur le bassin Annécien, Infinisys aide les entreprises à booster leur présence en ligne et à sécuriser leur infrastructure. Notre mission : fusionner la robustesse de l'informatique et la finesse du digital pour des résultats concrets.",
}

// PRESENTATION
export function About() {
  return (
    <section className="relative overflow-hidden bg-[#050f16] py-32 text-center text-white">
      {/* Tech Grid */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px] drop-shadow-2xl"></div>

      {/* Glowing Orbs */}
      <div className="bg-brand-azure/20 pointer-events-none absolute top-0 left-1/4 h-96 w-96 rounded-full mix-blend-screen blur-[120px]"></div>
      <div className="bg-brand-night/80 pointer-events-none absolute right-1/4 bottom-1/4 h-64 w-64 rounded-full mix-blend-screen blur-[100px]"></div>

      <div className="relative z-10 container mx-auto flex max-w-4xl flex-col items-center px-4">
        {/* Pill Badge */}
        <div className="border-brand-azure/30 bg-brand-azure/10 text-brand-azure glow-azure mb-10 flex items-center justify-center gap-2 rounded-full border px-6 py-2 text-sm font-bold tracking-widest uppercase backdrop-blur-md">
          <Sparkles size={16} /> <span>{aboutContent.title}</span>
        </div>

        <h2 className="mb-12 text-4xl leading-tight font-black tracking-tight md:text-6xl lg:text-7xl">
          L'expertise IT <span className="text-gradient-azure">Sans Faille.</span>
          <br />
          L'audace <span className="text-brand-azure text-shadow-azure">Créative.</span>
        </h2>

        <div className="glass-panel group hover:border-brand-azure/30 hover:glow-azure relative overflow-hidden rounded-3xl p-8 transition-colors duration-500 md:p-14">
          <div className="via-brand-azure/50 absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent to-transparent"></div>
          <p className="text-brand-silver text-xl leading-relaxed font-medium md:text-2xl">
            {aboutContent.text}
          </p>
          <div className="from-brand-azure/5 pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t to-transparent"></div>
        </div>
      </div>
    </section>
  )
}
