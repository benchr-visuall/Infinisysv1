'use client'

import { Target } from 'lucide-react'
import { motion, useInView, useMotionValue, useSpring } from 'framer-motion'
import { useEffect, useRef } from 'react'

// COUNTER COMPONENT
function Counter({ value, duration = 2 }: { value: string; duration?: number }) {
  const numericValue = parseInt(value)
  const ref = useRef<HTMLSpanElement>(null)
  const motionValue = useMotionValue(0)
  const springValue = useSpring(motionValue, {
    damping: 30,
    stiffness: 100,
  })
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  useEffect(() => {
    if (isInView) {
      motionValue.set(numericValue)
    }
  }, [isInView, motionValue, numericValue])

  useEffect(() => {
    springValue.on('change', (latest) => {
      if (ref.current) {
        ref.current.textContent = Math.floor(latest).toString()
      }
    })
  }, [springValue])

  return <span ref={ref}>0</span>
}

// DATA
const visionData = {
  title: 'Des performances mesurables. Un impact direct.',
  content:
    "L'ère digitale impose une exigence sans faille. Infinisys fusionne expertise technique et créativité pour booster votre croissance. Nous éclairons votre avenir numérique.",
}

const statsData = [
  { id: '1', value: '87', text: 'des consommateurs débutent leur recherche en ligne.' },
  { id: '2', value: '82', text: 'de confiance en plus avec un site professionnel.' },
  { id: '3', value: '64', text: 'des PME constatent une croissance accélérée via le SEO.' },
] as const

// PRESENTATION
export function VisionStats() {
  return (
    <section id="vision" className="text-brand-night relative overflow-hidden bg-white py-32">
      <div className="bg-brand-azure/5 pointer-events-none absolute inset-y-0 right-0 w-1/3 blur-[150px]"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="mb-10 flex justify-center md:hidden">
          <div className="border-brand-night/10 bg-brand-night/5 text-brand-night flex items-center gap-2 rounded-full border px-6 py-2 text-sm font-bold tracking-widest uppercase backdrop-blur-md">
            <Target size={16} className="text-brand-azure" /> Vision
          </div>
        </div>

        <div className="grid items-center gap-16 lg:grid-cols-2">
          {/* Vision Text */}
          <div className="max-w-xl">
            <div className="border-brand-night/10 bg-brand-night/5 text-brand-night mb-8 hidden items-center gap-2 rounded-full border px-6 py-2 text-sm font-bold tracking-widest uppercase backdrop-blur-md md:inline-flex">
              <Target size={16} className="text-brand-azure" /> Vision
            </div>

            <h2 className="mb-8 text-4xl leading-tight font-black md:text-5xl lg:text-6xl">
              Transformez vos <span className="text-brand-azure">défis</span> en{' '}
              <span className="text-brand-azure">opportunités</span>.
            </h2>
            <p className="text-brand-night/70 border-brand-azure border-l-4 pl-6 text-xl leading-relaxed font-medium">
              {visionData.content}
            </p>
          </div>

          {/* Stats Glass Bento Grid */}
          <div className="grid gap-6 sm:grid-cols-2">
            {statsData.map((stat, idx) => {
              const bgClass =
                idx === 0
                  ? 'bg-brand-night text-white'
                  : idx === 1
                    ? 'bg-brand-azure text-white'
                    : 'bg-brand-silver/20 text-brand-night sm:col-span-2 border border-brand-night/10'
              const numClass =
                idx === 2 ? 'text-brand-azure' : 'text-brand-azure drop-shadow-md brightness-150'
              const textClass =
                idx === 2
                  ? 'text-brand-night/80 group-hover:text-brand-night'
                  : 'text-white/80 group-hover:text-white'

              return (
                <motion.div
                  key={stat.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1 }}
                  className={`${bgClass} group relative overflow-hidden rounded-[2rem] p-10 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl`}
                >
                  <div className="mb-4 text-5xl font-black tracking-tighter drop-shadow-md md:text-6xl">
                    <span className={numClass}>
                      <Counter value={stat.value} />%
                    </span>
                  </div>
                  <p className={`text-base font-bold transition-colors ${textClass}`}>
                    {stat.text}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
