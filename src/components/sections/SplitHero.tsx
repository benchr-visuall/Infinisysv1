'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Code, Server } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

export function SplitHero() {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null)
  const router = useRouter()

  // Desktop clip paths (Slanted!)
  // Base 50/50: Left gets 55% at top, 45% at bottom. Right gets 55% at top, 100% width etc.
  // Actually, left polygon: "polygon(0 0, 55% 0, 45% 100%, 0 100%)"
  // Right polygon: "polygon(55% 0, 100% 0, 100% 100%, 45% 100%)"
  // When hovering left, left takes more space: "polygon(0 0, 75% 0, 65% 100%, 0 100%)"

  const leftClipPath =
    hoveredSide === 'left'
      ? 'polygon(0% 0%, 75% 0%, 65% 100%, 0% 100%)'
      : hoveredSide === 'right'
        ? 'polygon(0% 0%, 35% 0%, 25% 100%, 0% 100%)'
        : 'polygon(0% 0%, 55% 0%, 45% 100%, 0% 100%)'

  const rightClipPath =
    hoveredSide === 'left'
      ? 'polygon(75% 0%, 100% 0%, 100% 100%, 65% 100%)'
      : hoveredSide === 'right'
        ? 'polygon(35% 0%, 100% 0%, 100% 100%, 25% 100%)'
        : 'polygon(55% 0%, 100% 0%, 100% 100%, 45% 100%)'

  return (
    <section className="bg-background relative h-[100svh] w-full overflow-hidden">
      {/* Mobile view: Stacked (not slanted to save space, or just use simple flex) */}
      <div className="absolute inset-0 z-10 flex flex-col md:hidden">
        <div
          className="relative flex-1 cursor-pointer"
          onClick={() => router.push('/infrastructure-it')}
        >
          <Image src="/hero-it.png" alt="IT Infra" fill className="object-cover" />
          <div className="bg-brand-night/80 absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
            <Server className="text-brand-silver mb-2" size={32} />
            <h1 className="mb-2 text-2xl font-bold text-white">Infrastructure & IT</h1>
            <p className="text-brand-silver text-sm">
              L'ingénierie au service de votre résilience.
            </p>
          </div>
        </div>

        <div
          className="relative flex-1 cursor-pointer"
          onClick={() => router.push('/agence-et-creation')}
        >
          <Image src="/hero-digital.png" alt="Digital Agency" fill className="object-cover" />
          <div className="bg-brand-azure/80 absolute inset-0 z-10 flex flex-col items-center justify-center p-6 text-center">
            <Code className="mb-2 text-white" size={32} />
            <h1 className="mb-2 text-2xl font-bold text-white">Agence & Création</h1>
            <p className="text-sm text-white/80">Créer l'exception numérique.</p>
          </div>
        </div>
      </div>

      {/* Desktop view: Slanted Split */}
      <div className="absolute inset-0 z-20 hidden md:block">
        {/* VS Badge */}
        <div
          className="absolute left-[50%] top-1/2 -translate-x-1/2 -translate-y-1/2 z-50 pointer-events-none w-16 h-16 md:w-20 md:h-20 rounded-full bg-background/20 backdrop-blur-md border border-white/20 flex items-center justify-center text-white shadow-2xl transition-all duration-500 overflow-hidden"
          style={{
            left: hoveredSide === 'left' ? '70%' : hoveredSide === 'right' ? '30%' : '50%',
          }}
        >
          <div className="relative w-10 h-10 md:w-12 md:h-12 overflow-hidden flex items-start justify-center">
            {/* Using object-top and scaling up to crop the bottom text */}
            <Image 
              src="/logos/Infinisys logo 4.png" 
              alt="Infinisys Icon" 
              width={100} 
              height={100} 
              className="absolute top-0 w-full h-[200%] object-cover object-top mix-blend-difference"
            />
          </div>
        </div>

        {/* LEFT SIDE: IT Infrastructure */}
        <motion.div
          className="group absolute inset-0 cursor-pointer overflow-hidden"
          animate={{ clipPath: leftClipPath }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setHoveredSide('left')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => router.push('/infrastructure-it')}
        >
          <Image
            src="/hero-it.png"
            alt="IT Background"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            priority
          />
          {/* Blend layers for blue styling */}
          <div className="bg-brand-night/80 absolute inset-0 mix-blend-multiply" />
          <div className="from-brand-night/90 absolute inset-0 bg-gradient-to-r to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center p-16">
            <div className="max-w-md">
              <motion.div
                animate={{
                  scale: hoveredSide === 'left' ? 1.05 : 1,
                  opacity: hoveredSide === 'right' ? 0.3 : 1,
                }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8 flex h-16 w-16 items-center justify-center rounded-2xl border border-white/10 bg-white/10 backdrop-blur-lg">
                  <Server size={32} className="text-brand-silver" />
                </div>

                <h1 className="mb-6 text-4xl leading-tight font-black tracking-tight text-white md:text-5xl lg:text-6xl">
                  Infrastructure &<br />
                  Solutions <span className="text-brand-silver">Documentaires</span>
                </h1>

                <p className="text-brand-silver/90 mb-8 max-w-sm text-xl">
                  L'ingénierie matérielle au service de votre résilience.
                </p>

                <div className="group-hover:text-brand-silver flex items-center gap-3 font-bold text-white transition-colors">
                  <span className="after:bg-brand-silver relative hidden after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:transition-transform after:duration-300 group-hover:after:origin-bottom-left group-hover:after:scale-x-100 lg:inline">
                    Découvrir le Pôle IT
                  </span>
                  <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* RIGHT SIDE: Digital Agency */}
        <motion.div
          className="group absolute inset-0 cursor-pointer overflow-hidden"
          animate={{ clipPath: rightClipPath }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          onMouseEnter={() => setHoveredSide('right')}
          onMouseLeave={() => setHoveredSide(null)}
          onClick={() => router.push('/agence-et-creation')}
        >
          <Image
            src="/hero-digital.png"
            alt="Digital Background"
            fill
            className="object-cover transition-transform duration-1000 group-hover:scale-105"
            priority
          />
          {/* Blend layers for azure styling */}
          <div className="bg-brand-azure/70 absolute inset-0 mix-blend-multiply" />
          <div className="from-brand-azure/90 via-brand-azure/50 absolute inset-0 bg-gradient-to-l to-transparent" />

          {/* Content */}
          <div className="absolute inset-0 flex items-center justify-end p-16">
            <div className="flex max-w-md flex-col items-end text-right">
              <motion.div
                animate={{
                  scale: hoveredSide === 'right' ? 1.05 : 1,
                  opacity: hoveredSide === 'left' ? 0.3 : 1,
                }}
                transition={{ duration: 0.6 }}
              >
                <div className="mb-8 ml-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-white/30 bg-white/20 backdrop-blur-lg">
                  <Code size={32} className="text-white" />
                </div>

                <h1 className="mb-6 text-4xl leading-tight font-black tracking-tight text-white md:text-5xl lg:text-6xl">
                  Agence &<br />
                  <span className="text-white/80">Création</span>
                </h1>

                <p className="mb-8 ml-auto max-w-sm text-xl text-white/90">
                  Créer l'exception numérique. Nous transformons votre image en levier de
                  conversion.
                </p>

                <div className="flex items-center justify-end gap-3 font-bold text-white transition-colors group-hover:text-white/80">
                  <span className="relative hidden after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:origin-bottom-right after:scale-x-0 after:bg-white after:transition-transform after:duration-300 group-hover:after:origin-bottom-left group-hover:after:scale-x-100 lg:inline">
                    Découvrir le Pôle Digital
                  </span>
                  <ArrowRight className="h-6 w-6 transition-transform duration-300 group-hover:translate-x-2" />
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
