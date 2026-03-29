// DATA
const navLinks = [
  { id: 'vision', label: 'Notre Vision', href: '/#vision' },
  { id: 'methodology', label: 'Méthodologie', href: '/#methodology' },
  { id: 'it', label: 'IT & Infra', href: '/infrastructure-it' },
  { id: 'digital', label: 'Agence Digitale', href: '/agence-et-creation' },
  { id: 'contact', label: 'Contact', href: '/#contact' },
] as const

// PRESTENTATION
import Link from 'next/link'
import Image from 'next/image'
import { MobileMenu } from './MobileMenu'

export function Navigation() {
  return (
    <header className="bg-background/80 border-brand-silver/10 fixed top-0 right-0 left-0 z-50 border-b backdrop-blur-md">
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
              className="text-brand-silver text-sm font-bold tracking-wide uppercase transition-colors hover:text-white"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/#contact"
            className="text-brand-azure border-brand-azure/30 hover:bg-brand-azure rounded-full border bg-white/5 px-6 py-2.5 text-sm font-bold tracking-wide uppercase shadow-[0_0_15px_rgba(43,145,208,0.2)] transition-all hover:text-white hover:shadow-[0_0_20px_rgba(43,145,208,0.5)]"
          >
            Démarrer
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
