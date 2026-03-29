import { Server } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'

const itPoles = [
  {
    id: '01',
    title: 'Solutions Documentaires & Copieurs',
    content:
      'Vente et location de systèmes de reproduction multifonctions haute performance. Maintenance réactive et gestion intelligente des flux documentaires pour réduire vos coûts opérationnels.',
  },
  {
    id: '02',
    title: 'Infrastructure & Infogérance',
    content:
      'Installation de parcs informatiques, serveurs et réseaux sécurisés. Monitoring 24h/24 pour assurer une continuité de service totale.',
  },
  {
    id: '03',
    title: 'Cybersécurité Avancée',
    content:
      'Protection de vos données critiques. Audit de vulnérabilité, pare-feu nouvelle génération et certificats SSL.',
  },
] as const

export default function InfrastructureITPage() {
  return (
    <div className="bg-background min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-brand-night relative overflow-hidden py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-[url('/hero-it.png')] bg-cover bg-center opacity-30 mix-blend-overlay"></div>
        <div className="to-brand-night/90 absolute inset-0 bg-gradient-to-b from-transparent"></div>
        <div className="relative z-10 container mx-auto max-w-5xl px-4 text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/20 bg-white/10 shadow-2xl backdrop-blur-xl">
            <Server size={40} className="text-brand-silver" />
          </div>
          <h1 className="mb-6 text-5xl font-black tracking-tight drop-shadow-lg md:text-7xl">
            Infrastructure &<br />
            Solutions Documentaires
          </h1>
          <p className="text-brand-silver/90 mx-auto max-w-2xl text-xl leading-relaxed md:text-2xl">
            L'ingénierie matérielle au service de votre résilience. Nous bâtissons le socle
            technologique de votre entreprise.
          </p>
        </div>
      </section>

      {/* Poles Details */}
      <section className="py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {itPoles.map((pole) => (
              <div
                key={pole.id}
                className="dark:bg-foreground/5 border-brand-silver/30 dark:border-brand-silver/10 group relative overflow-hidden rounded-3xl border bg-white p-8 shadow-xl transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="text-brand-night/5 absolute -top-10 -right-10 text-9xl font-black transition-transform duration-500 group-hover:scale-110 dark:text-white/5">
                  {pole.id}
                </div>
                <div className="relative z-10">
                  <h3 className="text-foreground mb-4 text-2xl font-bold">{pole.title}</h3>
                  <div className="bg-brand-night dark:bg-brand-silver mb-6 h-1 w-12"></div>
                  <p className="text-foreground/80 leading-relaxed font-medium">{pole.content}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ContactForm />

      {/* Footer */}
      <footer className="text-foreground/50 bg-background border-brand-silver/10 border-t py-8 text-center text-sm">
        <p>© {new Date().getFullYear()} Infinisys. Tous droits réservés.</p>
      </footer>
    </div>
  )
}
