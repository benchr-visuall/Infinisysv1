// DATA
const navLinks = [
  { id: 'vision', label: 'Notre Vision', href: '#vision' },
  { id: 'methodology', label: 'Méthodologie', href: '#methodology' },
  { id: 'it', label: 'IT & Infrastructure', href: '#it' },
  { id: 'digital', label: 'Agence Digitale', href: '#digital' },
  { id: 'contact', label: 'Contact', href: '#contact' },
] as const

// PRESTENTATION
import Link from 'next/link'
import Image from 'next/image'
import { MobileMenu } from './MobileMenu'

export function Navigation() {
  return (
    <header className="bg-background/80 border-brand-silver/20 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="z-50 flex items-center gap-2">
          <Image
            src="/logos/Infinisys logo V2 - 1.png"
            alt="Infinisys Logo"
            width={225}
            height={60}
            className="object-contain"
          />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.id}
              href={link.href}
              className="text-foreground/80 hover:text-brand-azure text-sm font-medium transition-colors"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="#contact"
            className="bg-brand-azure text-brand-white hover:bg-brand-night rounded-full px-5 py-2.5 text-sm font-medium transition-colors"
          >
            Démarrer un projet
          </Link>
        </nav>

        {/* Mobile Nav Toggle */}
        <div className="md:hidden">
          <MobileMenu links={navLinks} />
        </div>
      </div>
    </header>
  )
}
