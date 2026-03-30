import Link from 'next/link'
import Image from 'next/image'
import { Mail, MapPin, Phone, X, ArrowUpRight } from 'lucide-react'

// DATA
const footerLinks = {
  solutions: [
    { label: 'Infrastructure IT', href: '/infrastructure-it' },
    { label: 'Cybersécurité', href: '/infrastructure-it' },
    { label: 'Solutions Documentaires', href: '/infrastructure-it' },
  ],
  agence: [
    { label: 'Création Web', href: '/agence-et-creation' },
    { label: 'Design & Branding', href: '/agence-et-creation' },
    { label: 'SEO & Visibilité', href: '/agence-et-creation' },
  ],
  company: [
    { label: 'Notre Vision', href: '/#vision' },
    { label: 'Méthodologie', href: '/#methodology' },
    { label: 'Contact', href: '/#contact' },
  ],
}

// PRESENTATION
export function Footer() {
  return (
    <footer className="bg-brand-night relative overflow-hidden border-t border-white/5 py-12 md:pt-20 md:pb-10">
      {/* Background Decorative Element */}
      <div className="bg-brand-azure/5 pointer-events-none absolute right-0 bottom-0 h-[500px] w-[500px] rounded-full blur-[120px]"></div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="mb-16 grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          {/* Logo & Info */}
          <div className="flex flex-col gap-6">
            <Link href="/" className="inline-block h-auto w-32 md:w-40">
              <Image
                src="/logos/logo-simple.svg"
                alt="Infinisys Logo"
                width={160}
                height={60}
                className="object-contain brightness-200 filter"
              />
            </Link>
            <p className="text-brand-silver/70 max-w-xs text-base leading-relaxed">
              Fusion de la robustesse IT et la finesse digitale pour propulser votre entreprise vers
              l'excellence technologique.
            </p>
            <div className="flex gap-4">
              <Link
                href="#"
                className="hover:border-brand-azure hover:bg-brand-azure/10 text-brand-silver hover:text-brand-azure flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-white/5 transition-all"
              >
                <X size={18} />
              </Link>
            </div>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-lg font-black tracking-wider text-white uppercase">
              <span className="bg-brand-azure h-1.5 w-1.5 rounded-full"></span>
              Pôle IT
            </h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.solutions.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-silver/60 hover:text-brand-azure group flex items-center transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="ml-1 -translate-y-1 opacity-0 transition-all group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Links 2 */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-lg font-black tracking-wider text-white uppercase">
              <span className="bg-brand-azure h-1.5 w-1.5 rounded-full"></span>
              Pôle Digital
            </h4>
            <ul className="flex flex-col gap-4">
              {footerLinks.agence.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-brand-silver/60 hover:text-brand-azure group flex items-center transition-colors"
                  >
                    {link.label}
                    <ArrowUpRight
                      size={14}
                      className="ml-1 -translate-y-1 opacity-0 transition-all group-hover:opacity-100"
                    />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="mb-6 flex items-center gap-2 text-lg font-black tracking-wider text-white uppercase">
              <span className="bg-brand-azure h-1.5 w-1.5 rounded-full"></span>
              Connexion
            </h4>
            <ul className="flex flex-col gap-5">
              <li className="flex items-start gap-3">
                <MapPin size={20} className="text-brand-azure shrink-0" />
                <span className="text-brand-silver/70">
                  Bassin Annécien, <br />
                  Haute-Savoie, France
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone size={20} className="text-brand-azure shrink-0" />
                <Link
                  href="tel:#"
                  className="text-brand-silver/70 transition-colors hover:text-white"
                >
                  04 XX XX XX XX
                </Link>
              </li>
              <li className="flex items-center gap-3">
                <Mail size={20} className="text-brand-azure shrink-0" />
                <Link
                  href="mailto:contact@infinisys.com"
                  className="text-brand-silver/70 transition-colors hover:text-white"
                >
                  contact@infinisys.com
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="text-brand-silver/40 flex flex-col items-center justify-between gap-6 border-t border-white/5 pt-8 text-sm md:flex-row">
          <p>© {new Date().getFullYear()} Infinisys. Ingénierie Digitale & Solutions IT.</p>
          <div className="flex gap-8">
            <Link href="#" className="hover:text-brand-azure transition-colors">
              Confidentialité
            </Link>
            <Link href="#" className="hover:text-brand-azure transition-colors">
              Mentions Légales
            </Link>
            <Link href="#" className="hover:text-brand-azure transition-colors">
              Cookies
            </Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
