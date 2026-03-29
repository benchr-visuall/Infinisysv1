import { ArrowRight, Layers } from 'lucide-react'

// DATA
const methodologySteps = [
  {
    id: '01',
    title: 'Analyse & Stratégie',
    description: "Audit de l'existant et définition de la feuille de route.",
  },
  {
    id: '02',
    title: 'Conception & Design',
    description: "Création de l'interface (UI/UX) captivante.",
  },
  {
    id: '03',
    title: 'Dév. & Intégration',
    description: 'Mise en œuvre technique haute performance.',
  },
  {
    id: '04',
    title: 'Déploiement',
    description: 'Lancement et suivi des résultats en continu.',
  },
] as const

// PRESTENTATION
export function Methodology() {
  return (
    // "et une autre avec le bleu clair que je t'avait donner" (#2b91d0 = brand-azure)
    <section
      id="methodology"
      className="bg-brand-azure relative overflow-hidden border-t border-white/10 py-32 text-white shadow-[inset_0_20px_40px_rgba(0,0,0,0.1)]"
    >
      {/* Light rays / Grid overlay for dreamy feeling */}
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff15_1px,transparent_1px),linear-gradient(to_bottom,#ffffff15_1px,transparent_1px)] bg-[size:100px_100px]"></div>
      <div className="pointer-events-none absolute top-0 left-0 h-[500px] w-[500px] rounded-full bg-white/20 mix-blend-overlay blur-[150px]"></div>

      <div className="relative z-10 container mx-auto max-w-6xl px-4">
        <div className="mx-auto mb-20 flex max-w-3xl flex-col items-center text-center">
          <div className="mb-8 flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-2 text-sm font-bold tracking-widest text-white uppercase drop-shadow-sm backdrop-blur-md">
            <Layers size={16} /> Processus Expert
          </div>
          <h2 className="mb-6 text-4xl font-black tracking-tight text-white drop-shadow-md md:text-6xl">
            Construisez votre <span className="text-brand-night">succès</span>
            <br />
            étape par étape.
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {methodologySteps.map((step) => (
            <div key={step.id} className="group relative">
              <div className="hover:text-brand-azure hover:glow-azure-strong relative h-full overflow-hidden rounded-3xl border border-white/20 bg-white/10 p-8 backdrop-blur-xl transition-transform duration-500 hover:-translate-y-3 hover:bg-white hover:shadow-[0_20px_50px_rgba(10,31,45,0.3)]">
                <div className="relative z-10">
                  <div className="group-hover:text-brand-azure/20 mb-6 text-6xl font-black text-white/30 drop-shadow-sm transition-colors duration-300">
                    {step.id}
                  </div>
                  <h3 className="group-hover:text-brand-night mb-4 text-2xl font-bold text-white drop-shadow-sm transition-colors group-hover:drop-shadow-none">
                    {step.title}
                  </h3>
                  <p className="group-hover:text-brand-night/80 font-medium text-white/90 transition-colors">
                    {step.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
