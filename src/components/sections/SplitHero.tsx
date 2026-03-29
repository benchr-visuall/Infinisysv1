'use client'

import { useState, useRef, useEffect } from 'react'
import { motion, useScroll, useTransform, useSpring, AnimatePresence } from 'framer-motion'
import { ArrowRight, Code, Server, Zap } from 'lucide-react'
import { useRouter } from 'next/navigation'
import Image from 'next/image'

// --- COMPONENTS ---

const DataStream = ({ side }: { side: 'left' | 'right' }) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden opacity-20 ${side === 'left' ? 'rotate-[-10deg]' : 'rotate-[10deg]'}`}
    >
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ y: ['0%', '100%'], opacity: [0, 1, 0] }}
          transition={{
            duration: 3 + i,
            repeat: Infinity,
            ease: 'linear',
            delay: i * 0.8,
          }}
          className="via-brand-azure absolute h-40 w-px bg-gradient-to-b from-transparent to-transparent"
          style={{ left: `${20 * i}%` }}
        />
      ))}
    </div>
  )
}

export function SplitHero() {
  const [hoveredSide, setHoveredSide] = useState<'left' | 'right' | null>(null)
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 })
  const containerRef = useRef<HTMLDivElement>(null)
  const router = useRouter()

  // Parallax values
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const { clientX, clientY } = e
      const { innerWidth, innerHeight } = window
      setMousePos({
        x: (clientX / innerWidth - 0.5) * 40,
        y: (clientY / innerHeight - 0.5) * 40,
      })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  const springX = useSpring(mousePos.x, { stiffness: 100, damping: 30 })
  const springY = useSpring(mousePos.y, { stiffness: 100, damping: 30 })

  const leftClipPath =
    hoveredSide === 'left'
      ? 'polygon(0% 0%, 80% 0%, 70% 100%, 0% 100%)'
      : hoveredSide === 'right'
        ? 'polygon(0% 0%, 30% 0%, 20% 100%, 0% 100%)'
        : 'polygon(0% 0%, 55% 0%, 45% 100%, 0% 100%)'

  const rightClipPath =
    hoveredSide === 'left'
      ? 'polygon(80% 0%, 100% 0%, 100% 100%, 70% 100%)'
      : hoveredSide === 'right'
        ? 'polygon(30% 0%, 100% 0%, 100% 100%, 20% 100%)'
        : 'polygon(55% 0%, 100% 0%, 100% 100%, 45% 100%)'

  return (
    <section
      ref={containerRef}
      className="relative h-[100svh] w-full cursor-default overflow-hidden bg-[#050f16]"
    >
      {/* GLOBAL BACKGROUND GRID */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#ffffff03_1px,transparent_1px),linear-gradient(to_bottom,#ffffff03_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>

      {/* CENTRAL HUB (INTERACTIVE LOGO) */}
      <motion.div
        className="pointer-events-none absolute top-1/2 z-50 -translate-y-1/2"
        animate={{
          // The slanted line goes from 55% (top) to 45% (bottom) when neutral.
          // Center is precisely at 50% horizontally at the vertical middle (50%).
          left: hoveredSide === 'left' ? '75%' : hoveredSide === 'right' ? '25%' : '50%',
          x: '-50%',
          scale: hoveredSide ? 2.5 : 1, // 150% increase to be very visible, or 2 for 100%
        }}
        transition={{ type: 'spring', stiffness: 120, damping: 20 }}
        style={{
          y: springY,
        }}
      >
        <div className="group relative">
          <motion.div
            animate={{
              filter: hoveredSide
                ? 'brightness(2) drop-shadow(0 0 30px rgba(255,255,255,0.6))'
                : 'brightness(1.5) drop-shadow(0 0 15px rgba(255,255,255,0.3))',
            }}
            className="relative flex h-24 w-24 items-center justify-center transition-all duration-500 md:h-32 md:w-32"
          >
            <Image src="/logos/logo-simple.svg" alt="Logo" fill className="object-contain" />
          </motion.div>
        </div>
      </motion.div>

      {/* LEFT SIDE: INFRASTRUCTURE IT */}
      <motion.div
        className="group/side absolute inset-0 cursor-pointer overflow-hidden"
        animate={{ clipPath: leftClipPath }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHoveredSide('left')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => router.push('/infrastructure-it')}
      >
        {/* BG Layer with Parallax */}
        <motion.div
          style={{
            x: useTransform(springX, (x) => x * -0.5),
            y: useTransform(springY, (y) => y * -0.5),
          }}
          className="absolute inset-0"
        >
          <Image
            src="/hero-it.png"
            alt="IT"
            fill
            className="object-cover opacity-30 grayscale transition-all duration-1000 group-hover/side:grayscale-0"
          />
          <div className="bg-brand-night/90 blend-multiply absolute inset-0" />
          <DataStream side="left" />
        </motion.div>

        {/* Content Block with independent Parallax */}
        <motion.div
          className="absolute inset-y-0 left-[25%] flex w-full max-w-2xl -translate-x-1/2 items-center justify-center px-4"
          style={{
            x: useTransform(springX, (x) => x * 0.8),
            y: useTransform(springY, (y) => y * 0.8),
          }}
        >
          <div className="relative w-full text-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: hoveredSide === 'right' ? 0.1 : 1, x: 0 }}
              className="relative p-10 md:p-14"
            >
              {/* Refined Rounded Tech Box Background */}
              <div className="bg-brand-night/40 group-hover/side:border-brand-azure/50 absolute inset-y-0 right-[-100vw] left-0 rounded-[2.5rem] border border-white/10 shadow-2xl backdrop-blur-md transition-all"></div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="text-brand-silver/50 mb-6 flex items-center gap-3 font-mono text-[10px] tracking-widest uppercase">
                  <div className="h-px w-10 bg-current"></div>
                  <span>IT // Infrastructure</span>
                  <div className="h-px w-10 bg-current"></div>
                </div>

                <h2 className="mb-4 text-center text-3xl font-black tracking-tight text-white md:text-5xl lg:text-5xl">
                  Infrastructure &<br />
                  <span className="text-brand-silver group-hover/side:text-brand-azure transition-colors">
                    Solutions
                  </span>
                </h2>

                <p className="text-brand-silver/90 mb-8 max-w-sm text-center text-lg">
                  L'ingénierie matérielle au service de votre résilience.
                </p>

                <div className="border-brand-silver/20 hover:bg-brand-silver/20 group/btn inline-flex items-center gap-3 rounded-full border bg-white/5 px-6 py-3 font-bold text-white transition-colors">
                  Découvrir le Pôle IT
                  <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* RIGHT SIDE: DIGITAL AGENCY */}
      <motion.div
        className="group/side absolute inset-0 cursor-pointer overflow-hidden"
        animate={{ clipPath: rightClipPath }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        onMouseEnter={() => setHoveredSide('right')}
        onMouseLeave={() => setHoveredSide(null)}
        onClick={() => router.push('/agence-et-creation')}
      >
        {/* BG Layer with Parallax */}
        <motion.div
          style={{
            x: useTransform(springX, (x) => x * -0.5),
            y: useTransform(springY, (y) => y * -0.5),
          }}
          className="absolute inset-0"
        >
          <Image
            src="/hero-digital.png"
            alt="Digital"
            fill
            className="object-cover opacity-30 contrast-125 md:left-[20%]"
          />
          <div className="bg-brand-azure/80 absolute inset-0 mix-blend-multiply" />
          <DataStream side="right" />
        </motion.div>

        {/* Content Block with independent Parallax */}
        <motion.div
          className="absolute inset-y-0 left-[75%] flex w-full max-w-2xl -translate-x-1/2 items-center justify-center px-4"
          style={{
            x: useTransform(springX, (x) => x * 0.8),
            y: useTransform(springY, (y) => y * 0.8),
          }}
        >
          <div className="relative w-full text-center">
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: hoveredSide === 'left' ? 0.1 : 1, x: 0 }}
              className="relative p-10 md:p-14"
            >
              {/* Refined Rounded Tech Box Background */}
              <div className="bg-brand-azure/20 absolute inset-y-0 right-0 left-[-100vw] rounded-[2.5rem] border border-white/20 shadow-2xl backdrop-blur-md"></div>

              <div className="relative z-10 flex flex-col items-center">
                <div className="mb-6 flex items-center justify-center gap-3 font-mono text-[10px] tracking-widest text-white/50 uppercase">
                  <div className="h-px w-10 bg-current"></div>
                  <span>Agence // Digitale</span>
                  <div className="h-px w-10 bg-current"></div>
                </div>

                <h2 className="mb-4 text-center text-3xl font-black tracking-tight text-white md:text-5xl lg:text-5xl">
                  Agence &<br />
                  <span className="text-white/80">Création</span>
                </h2>

                <p className="mb-8 max-w-sm text-center text-lg text-white/90">
                  Nous transformons votre image en levier de conversion.
                </p>

                <div className="text-brand-azure hover:bg-brand-silver group/btn inline-flex items-center gap-3 rounded-full bg-white px-6 py-3 font-bold transition-colors">
                  Découvrir le Digital
                  <ArrowRight className="h-5 w-5 group-hover/btn:translate-x-1" />
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>

      {/* SCROLL INDICATOR */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="pointer-events-none absolute bottom-10 left-1/2 z-50 flex -translate-x-1/2 flex-col items-center gap-2"
      >
        <span className="text-brand-silver/50 text-[9px] font-black tracking-widest uppercase">
          Explore Fusion
        </span>
        <div className="from-brand-silver/50 h-10 w-px bg-gradient-to-b to-transparent"></div>
      </motion.div>
    </section>
  )
}
