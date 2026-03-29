'use client'

import { Server, Printer, Network, ShieldCheck, Cpu, Database, Activity } from 'lucide-react'
import { ContactForm } from '@/components/sections/ContactForm'
import { motion } from 'framer-motion'
import Image from 'next/image'

const itPoles = [
  {
    id: '01',
    title: 'Solutions Documentaires',
    subtitle: 'ENGINEERING & PRINT',
    content:
      'Vente et location de systèmes multifonctions haute performance. Maintenance réactive et gestion intelligente des flux pour une efficience maximale.',
    icon: Printer,
    color: 'text-brand-silver',
    stats: 'Maintenance 4h',
  },
  {
    id: '02',
    title: 'Infogérance Systèmes',
    subtitle: 'MANAGED SERVICES',
    content:
      'Monitoring 24/7 de vos parcs informatiques, serveurs et réseaux. Nous assurons la stabilité critique nécessaire à votre croissance.',
    icon: Cpu,
    color: 'text-brand-azure',
    stats: 'Uptime 99.9%',
  },
  {
    id: '03',
    title: 'Cybersécurité Critique',
    subtitle: 'THREAT INTELLIGENCE',
    content:
      'Audit de vulnérabilité, pare-feu nouvelle génération et protection des données sensibles. Un bouclier impénétrable pour votre actif numérique.',
    icon: ShieldCheck,
    color: 'text-brand-azure',
    stats: 'Secured 24/7',
  },
] as const

export function InfrastructureITPage() {
  return (
    <div className="selection:bg-brand-azure/30 min-h-screen bg-[#050f16] pt-20 text-white">
      {/* BACKGROUND TECH ELEMENTS */}
      <div className="pointer-events-none fixed inset-0 z-0">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:3rem_3rem]"></div>
        <div className="bg-brand-azure/5 absolute top-0 right-0 h-[800px] w-[800px] rounded-full blur-[150px]"></div>
      </div>

      {/* HERO SECTION - REFINED */}
      <section className="relative overflow-hidden border-b border-white/5 pt-24 pb-20">
        <div className="via-brand-azure/50 absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent to-transparent opacity-50"></div>

        <div className="relative z-10 container mx-auto flex flex-col items-center px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="border-brand-silver/20 mb-6 flex items-center gap-2 rounded-full border bg-white/5 px-4 py-1.5 backdrop-blur-md"
          >
            <div className="bg-brand-azure h-1.5 w-1.5 animate-pulse rounded-full"></div>
            <span className="text-brand-silver/80 text-[10px] font-black tracking-[0.3em] uppercase">
              Systems Engineering
            </span>
          </motion.div>

          <h1 className="mb-8 text-center text-4xl leading-tight font-black tracking-tighter md:text-6xl lg:max-w-4xl lg:text-7xl">
            Infrastructure <span className="text-gradient-azure">Technique</span> & Solutions
            Critiques
          </h1>

          <div className="mt-12 grid w-full max-w-4xl grid-cols-2 gap-4 md:grid-cols-4">
            {[
              { label: 'Latency', value: '< 1ms', icon: Activity },
              { label: 'Storage', value: 'Petabyte', icon: Database },
              { label: 'Security', value: 'Tier 4', icon: ShieldCheck },
              { label: 'Network', value: '100Gbps', icon: Network },
            ].map((stat, i) => (
              <div
                key={i}
                className="group hover:border-brand-azure/30 flex flex-col items-center rounded-2xl border border-white/5 bg-white/[0.02] p-6 backdrop-blur-sm transition-colors"
              >
                <stat.icon
                  size={18}
                  className="text-brand-azure/60 group-hover:text-brand-azure mb-3 transition-colors"
                />
                <span className="text-brand-silver/40 mb-1 text-[10px] font-bold tracking-widest uppercase">
                  {stat.label}
                </span>
                <span className="text-xl font-black text-white">{stat.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED POLES - REFINED FLOW */}
      <section className="relative py-24">
        <div className="container mx-auto max-w-6xl px-4">
          <div className="flex flex-col gap-40">
            {itPoles.map((pole, index) => {
              const Icon = pole.icon
              const isEven = index % 2 !== 0

              return (
                <div
                  key={pole.id}
                  className={`flex flex-col items-center gap-16 md:flex-row md:gap-24 ${isEven ? 'md:flex-row-reverse' : ''}`}
                >
                  {/* ICON BLOCK */}
                  <div className="group relative flex-1">
                    <div className="bg-brand-azure/10 group-hover:bg-brand-azure/20 absolute inset-0 rounded-full blur-[100px] transition-all duration-700"></div>

                    <motion.div
                      whileHover={{ scale: 1.05 }}
                      className="bg-brand-night/40 relative z-10 mx-auto flex aspect-square w-full max-w-[350px] items-center justify-center overflow-hidden rounded-[3rem] border border-white/10 p-12 shadow-2xl backdrop-blur-xl"
                    >
                      <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10"></div>
                      <Icon
                        size={120}
                        className={`${pole.color} drop-shadow-[0_0_20px_rgba(255,255,255,0.1)] transition-transform duration-700 group-hover:scale-110`}
                        strokeWidth={0.5}
                      />

                      {/* Floating Detail Tags */}
                      <div className="absolute top-8 left-8 flex items-center gap-2">
                        <div className="bg-brand-azure h-2 w-2 rounded-full"></div>
                        <span className="text-brand-silver text-[10px] font-bold tracking-widest uppercase">
                          Active Status
                        </span>
                      </div>
                      <div className="text-brand-azure absolute right-8 bottom-8 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-black">
                        {pole.stats}
                      </div>
                    </motion.div>
                  </div>

                  {/* CONTENT BLOCK */}
                  <div className="flex-1 text-left">
                    <div className="mb-6 flex items-center gap-4">
                      <span className="text-brand-azure font-mono text-sm leading-none tracking-widest">
                        [{pole.id}]
                      </span>
                      <div className="from-brand-azure/30 h-px flex-1 bg-gradient-to-r to-transparent"></div>
                    </div>

                    <span className="text-brand-silver/50 mb-3 block text-[12px] font-black tracking-[0.4em] uppercase">
                      {pole.subtitle}
                    </span>

                    <h2 className="mb-8 text-3xl leading-tight font-black tracking-tighter text-white md:text-5xl">
                      {pole.title}
                    </h2>

                    <p className="text-brand-silver/80 border-brand-azure/20 mb-10 border-l-2 pl-6 text-lg leading-relaxed">
                      {pole.content}
                    </p>

                    <button className="hover:bg-brand-azure rounded-xl border border-white/10 bg-white/5 px-8 py-3 text-sm font-bold tracking-wider text-white transition-all hover:text-white hover:shadow-[0_0_30px_rgba(43,145,208,0.4)]">
                      DÉTAILS TECHNIQUES
                    </button>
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

export default InfrastructureITPage
