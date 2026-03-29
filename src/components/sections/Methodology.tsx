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
    description: "Création de l'interface (UI/UX) pour une ergonomie captivante.",
  },
  {
    id: '03',
    title: 'Développement & Intégration',
    description: 'Mise en œuvre technique haute performance.',
  },
  {
    id: '04',
    title: 'Déploiement & Optimisation',
    description: 'Lancement et suivi des résultats.',
  },
] as const

// PRESTENTATION
import { ArrowRight } from 'lucide-react'

export function Methodology() {
  return (
    <section id="methodology" className="bg-brand-night overflow-hidden py-24 text-white">
      <div className="container mx-auto px-4">
        <div className="mx-auto mb-16 max-w-3xl text-center">
          <h2 className="mb-6 text-3xl font-bold md:text-5xl">Le Processus Infinisys</h2>
          <p className="text-brand-silver/80 text-lg">
            Une approche méthodique et éprouvée pour garantir le succès de votre transformation
            numérique, étape par étape.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {methodologySteps.map((step, idx) => (
            <div key={step.id} className="group relative">
              <div className="hover:bg-brand-azure/20 hover:border-brand-azure/50 h-full rounded-2xl border border-white/10 bg-white/5 p-8 transition-all duration-300">
                <div className="group-hover:text-brand-azure mb-6 text-5xl font-black text-white/10 transition-colors">
                  {step.id}
                </div>
                <h3 className="mb-4 text-xl font-bold">{step.title}</h3>
                <p className="text-brand-silver/80">{step.description}</p>
              </div>

              {/* Connector lines (visible on lg screens) */}
              {idx < methodologySteps.length - 1 && (
                <div className="group-hover:text-brand-azure absolute top-1/2 -right-4 hidden translate-x-1/2 -translate-y-1/2 text-white/20 transition-colors lg:block">
                  <ArrowRight size={24} />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
