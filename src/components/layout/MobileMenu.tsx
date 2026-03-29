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
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="bg-background fixed inset-0 top-0 z-40 flex flex-col items-center gap-8 pt-24 text-lg"
          >
            {links.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="hover:text-brand-azure font-medium transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <Link
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="bg-brand-azure text-brand-white mt-4 rounded-full px-8 py-3 font-medium"
            >
              Démarrer un projet
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
