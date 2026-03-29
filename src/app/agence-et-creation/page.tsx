'use client'

import { Code, Globe, Palette, LineChart, Cpu, Layout, Layers, Sparkles } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'
import { motion } from 'framer-motion'
import Image from 'next/image'

const digitalPoles = [
  {
    id: '01',
    title: 'Plateformes Web Performance',
    subtitle: 'NEXT-GEN ARCHITECTURE',
    content:
      'Sites vitrines, e-commerce et applications métier robustes. SEO natif, temps de chargement éclair et UX orientée conversion.',
    icon: Layout,
    color: 'text-brand-azure',
    stats: 'Core Web Vitals 100',
  },
  {
    id: '02',
    title: 'Design & Branding Studio',
    subtitle: 'VISUAL IDENTITY',
    content:
      'Nous forgeons des identités visuelles fortes. Logos, chartes et supports digitaux conçus pour marquer les esprits durablement.',
    icon: Palette,
    color: 'text-brand-silver',
    stats: 'Custom Assets',
  },
  {
    id: '03',
    title: 'Accélération SEO Locale',
    subtitle: 'GROWTH STRATEGY',
    content:
      'Positionnez-vous là où vos clients cherchent. Stratégies de visibilité ciblées sur Google Maps et référencement naturel haute vélocité.',
    icon: LineChart,
    color: 'text-brand-azure',
    stats: 'Top Search Results',
  },
] as const

export function AgenceEtCreationPage() {
  return (
    <div className="selection:bg-brand-azure/30 min-h-screen bg-[#050f16] pt-20 text-white">
      {/* BACKGROUND EFFECTS */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(43,145,208,0.1),transparent_50%)]"></div>
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      {/* REFINED DIGITAL HERO */}
      <section className="border-brand-azure/10 relative overflow-hidden border-b pt-24 pb-20">
        <div className="relative z-10 container mx-auto flex flex-col items-center px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="bg-brand-azure/10 border-brand-azure/20 mb-8 rounded-2xl border p-3 backdrop-blur-xl"
          >
            <Sparkles size={24} className="text-brand-azure" />
          </motion.div>

          <h1 className="mb-8 text-center text-4xl leading-tight font-black tracking-tighter md:text-6xl lg:max-w-4xl lg:text-7xl">
            L'Agence & <span className="text-gradient-azure">La Création</span> de Demain
          </h1>

          <p className="text-brand-silver/70 mx-auto max-w-2xl text-center text-lg leading-relaxed font-medium">
            Nous fusionnons direction artistique et ingénierie logicielle pour transformer votre
            présence en ligne en un avantage compétitif majeur.
          </p>

          <div className="mt-12 flex flex-wrap justify-center gap-4">
            {['UI/UX Design', 'Fullstack Dev', 'SEO Growth', 'Branding'].map((tag) => (
              <span
                key={tag}
                className="text-brand-silver hover:border-brand-azure rounded-full border border-white/5 bg-white/5 px-5 py-2 text-[10px] font-black tracking-widest uppercase transition-colors"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* DIGITAL POLES - REFINED LAYOUT */}
      <section className="relative py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-40">
            {digitalPoles.map((pole, index) => {
              const Icon = pole.icon
              const isEven = index % 2 !== 0

              return (
                <div
                  key={pole.id}
                  className={`flex flex-col items-center gap-16 md:flex-row md:gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* VISUAL BLOCK */}
                  <div className="group relative flex-1">
                    <div className="bg-brand-azure/10 group-hover:bg-brand-azure/20 absolute inset-0 rounded-full blur-[80px] transition-all duration-700"></div>

                    <motion.div
                      whileHover={{ y: -10 }}
                      className="bg-brand-night/40 relative z-10 mx-auto flex aspect-[4/3] w-full max-w-[380px] items-center justify-center overflow-hidden rounded-[2.5rem] border border-white/10 p-12 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="absolute top-0 right-0 flex gap-2 p-6">
                        <div className="bg-brand-azure/30 h-2 w-2 rounded-full"></div>
                        <div className="bg-brand-azure/30 h-2 w-2 rounded-full"></div>
                        <div className="bg-brand-azure h-2 w-2 rounded-full"></div>
                      </div>

                      <Icon
                        size={100}
                        className={`${pole.color} group-hover:glow-azure drop-shadow-[0_0_15px_rgba(255,255,255,0.15)] transition-all duration-700`}
                        strokeWidth={0.5}
                      />

                      <div className="border-brand-azure/30 absolute bottom-8 left-8 border-l py-1 pl-4">
                        <span className="text-brand-azure mb-1 block text-[10px] font-black tracking-[0.2em] uppercase">
                          Target Quality
                        </span>
                        <span className="text-xs font-bold text-white uppercase">{pole.stats}</span>
                      </div>
                    </motion.div>
                  </div>

                  {/* CONTENT BLOCK */}
                  <div className="flex-1 text-left">
                    <div className="bg-brand-azure/10 border-brand-azure/20 text-brand-azure mb-6 inline-flex items-center gap-3 rounded-full border px-4 py-1 text-[10px] font-black tracking-widest uppercase">
                      Module {pole.id}
                    </div>

                    <h2 className="mb-6 text-3xl leading-tight font-black tracking-tighter text-white md:text-5xl">
                      {pole.title}
                    </h2>

                    <span className="text-brand-azure/60 mb-6 block font-mono text-[11px] tracking-[0.3em] uppercase">
                      // {pole.subtitle}
                    </span>

                    <p className="text-brand-silver/80 mb-10 max-w-lg text-lg leading-relaxed">
                      {pole.content}
                    </p>

                    <div className="flex gap-4">
                      {/* Sub-features micro-dots */}
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="bg-brand-azure/20 h-1.5 w-1.5 rounded-full"></div>
                      ))}
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      <ContactForm />
    </div>
  )
}

export default AgenceEtCreationPage
