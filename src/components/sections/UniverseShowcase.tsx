// DATA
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

// PRESTENTATION
import { Server, Code, CheckCircle2 } from 'lucide-react'

export function UniverseShowcase() {
  return (
    <div className="flex w-full flex-col">
      {/* IT Universe */}
      <section id="it" className="bg-background py-24">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start gap-12 md:flex-row">
            <div className="sticky top-32 md:w-1/3">
              <Server className="text-brand-night mb-6 h-16 w-16" />
              <h2 className="text-foreground mb-4 text-4xl font-bold">Pôle IT & Infra</h2>
              <p className="text-foreground/70 text-lg">
                L'ingénierie matérielle au service de votre résilience. Nous bâtissons le socle
                technologique de votre entreprise.
              </p>
            </div>

            <div className="grid gap-8 md:w-2/3">
              {itPoles.map((pole) => (
                <div
                  key={pole.id}
                  className="bg-brand-night group border-brand-silver/20 rounded-2xl border p-8 text-white transition-shadow hover:shadow-2xl"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-brand-silver/50 text-2xl font-black">{pole.id}.</span>
                    <h3 className="text-2xl font-bold">{pole.title}</h3>
                  </div>
                  <p className="text-brand-silver pl-10 text-lg leading-relaxed transition-colors group-hover:text-white">
                    {pole.content}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Digital Universe */}
      <section id="digital" className="bg-brand-azure py-24 text-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-start gap-12 md:flex-row">
            <div className="order-2 grid gap-8 md:order-1 md:w-2/3">
              {digitalPoles.map((pole) => (
                <div
                  key={pole.id}
                  className="group rounded-2xl border border-white/20 bg-white/10 p-8 backdrop-blur-md transition-all hover:bg-white/20"
                >
                  <div className="mb-4 flex items-center gap-4">
                    <span className="text-2xl font-black text-white/50">{pole.id}.</span>
                    <h3 className="text-2xl font-bold">{pole.title}</h3>
                  </div>
                  <p className="pl-10 text-lg leading-relaxed text-white/90 transition-colors group-hover:text-white">
                    {pole.content}
                  </p>
                </div>
              ))}
            </div>

            <div className="sticky top-32 order-1 md:order-2 md:w-1/3">
              <Code className="mb-6 h-16 w-16 text-white" />
              <h2 className="mb-4 text-4xl font-bold">Pôle Digital</h2>
              <p className="text-lg text-white/90">
                Conception de plateformes web sur-mesure et identités visuelles d'impact. Nous
                transformons votre image en levier de conversion.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
