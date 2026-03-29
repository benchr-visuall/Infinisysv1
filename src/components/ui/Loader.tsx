'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Image from 'next/image'

export function Loader() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Hide loader after 2.5 seconds
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500)

    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {isLoading && (
        <motion.div
          key="tech-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.1, filter: 'blur(10px)' }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#050f16]"
        >
          {/* Tech rotating background grids */}
          <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30"></div>

          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
            className="border-brand-azure/20 absolute h-[600px] w-[600px] rounded-full border border-dashed"
          />
          <motion.div
            animate={{ rotate: -360 }}
            transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
            className="absolute h-[450px] w-[450px] rounded-full border border-dotted border-white/10"
          />

          {/* Central Full Logo with Scanline */}
          <div className="relative flex flex-col items-center">
            <div className="glow-azure relative flex h-14 w-24 items-center justify-center overflow-hidden rounded-[1rem] border border-white/10 bg-white/5 shadow-[0_0_30px_rgba(43,145,208,0.2)] backdrop-blur-md md:h-20 md:w-36">
              <div className="relative flex h-20 w-20 items-center justify-center md:h-28 md:w-28">
                <Image
                  src="/logos/logo-simple.svg"
                  alt="Infinisys Full Logo"
                  fill
                  className="object-contain mix-blend-screen brightness-150 drop-shadow-2xl filter"
                />
              </div>

              {/* Scanline effect */}
              <motion.div
                animate={{ top: ['-20%', '120%'] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
                className="bg-brand-azure absolute right-0 left-0 h-1 shadow-[0_0_15px_#2b91d0]"
              />
            </div>

            {/* Initialization Text Matrix Style */}
            <div className="mt-8 flex flex-col items-center gap-2">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: [0, 1, 0.5, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
                className="text-brand-azure glow-azure font-mono text-xs tracking-[0.3em] uppercase md:text-sm"
              >
                System Boot Sequence
              </motion.div>

              <div className="flex gap-1">
                {[...Array(3)].map((_, i) => (
                  <motion.div
                    key={i}
                    animate={{ scaleY: [1, 2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 0.5, repeat: Infinity, delay: i * 0.1 }}
                    className="bg-brand-silver h-2 w-2 rounded-full"
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
