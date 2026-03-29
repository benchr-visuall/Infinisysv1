import { Code, CheckCircle2 } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'

const digitalPoles = [
  {
    id: '01',
    title: 'Création Web Haute Performance',
    content:
      'Sites vitrines, e-commerce et plateformes métier. Standards : Design Responsive, Temps de chargement optimisé, SEO natif et Sécurisation SSL.',
  },
  {
    id: '02',
    title: 'Design Graphique & Branding',
    content:
      'Création de logos, chartes graphiques et supports de communication. Valorisez votre image de marque avec des créations percutantes.',
  },
  {
    id: '03',
    title: 'SEO & Visibilité Locale',
    content:
      'Soyez visible là où vos clients vous cherchent. Optimisation de votre présence sur Google Maps et stratégie de référencement.',
  },
] as const

export default function AgenceEtCreationPage() {
  return (
    <div className="bg-background min-h-screen pt-24">
      {/* Hero Section */}
      <section className="bg-brand-azure relative overflow-hidden py-24 text-white md:py-32">
        <div className="absolute inset-0 bg-[url('/hero-digital.png')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="relative z-10 container mx-auto max-w-5xl px-4 text-center">
          <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl border border-white/30 bg-white/20 shadow-2xl backdrop-blur-xl">
            <Code size={40} className="text-white" />
          </div>
          <h1 className="mb-6 text-5xl font-black tracking-tight drop-shadow-lg md:text-7xl">
            Agence & Création
          </h1>
          <p className="mx-auto max-w-2xl text-xl leading-relaxed text-white/90 md:text-2xl">
            Conception de plateformes web sur-mesure et identités visuelles d'impact. Nous
            transformons votre image en levier de conversion.
          </p>
        </div>
      </section>

      {/* Poles Details */}
      <section className="py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="grid gap-8 md:grid-cols-3">
            {digitalPoles.map((pole) => (
              <div
                key={pole.id}
                className="dark:bg-foreground/5 dark:border-brand-silver/10 border-brand-silver/30 rounded-3xl border bg-white p-8 shadow-xl transition-transform duration-300 hover:-translate-y-2"
              >
                <div className="text-brand-azure/30 mb-6 text-4xl font-black">{pole.id}.</div>
                <h3 className="text-foreground mb-4 text-2xl font-bold">{pole.title}</h3>
                <p className="text-foreground/80 leading-relaxed">{pole.content}</p>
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
