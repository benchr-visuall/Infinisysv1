'use client'

import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { cn } from '@/lib/utils'

type LinkType = {
  id: string
  label: string
  href: string
}

export function MobileMenu({ links }: { links: readonly LinkType[] }) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="text-foreground relative z-50 p-2"
        aria-label="Menu"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="bg-brand-night/95 fixed inset-0 z-40 flex flex-col items-center justify-center gap-8 backdrop-blur-xl"
          >
            {/* Background details */}
            <div className="bg-brand-azure/10 absolute top-[-10%] right-[-10%] h-64 w-64 rounded-full blur-3xl"></div>
            <div className="bg-brand-azure/5 absolute bottom-[-10%] left-[-10%] h-96 w-96 rounded-full blur-3xl"></div>

            <nav className="relative z-10 flex flex-col items-center gap-6">
              {links.map((link, i) => (
                <motion.div
                  key={link.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className="text-brand-silver hover:text-brand-azure text-2xl font-black tracking-widest uppercase transition-colors"
                  >
                    {link.label}
                  </Link>
                </motion.div>
              ))}

              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: links.length * 0.1 }}
              >
                <Link
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="bg-brand-azure mt-8 block rounded-full px-10 py-4 text-lg font-bold tracking-wide text-white shadow-lg shadow-brand-azure/20"
                >
                  Démarrer un projet
                </Link>
              </motion.div>
            </nav>

            {/* Footer-like info in menu */}
            <div className="absolute bottom-10 flex flex-col items-center gap-2 text-white/30">
              <span className="text-[10px] font-black tracking-[0.2em] uppercase">
                Infinisys // Precision IT
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
