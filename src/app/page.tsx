import { SplitHero } from '@/components/sections/SplitHero'
import { VisionStats } from '@/components/sections/VisionStats'
import { Methodology } from '@/components/sections/Methodology'
import { About } from '@/components/sections/About'
import { ContactForm } from '@/components/sections/ContactForm'

export default function Home() {
  return (
    <>
      {/* 1. 50/50 Dual Interactive Slanted Hero */}
      <SplitHero />

      {/* 2. About Us (As requested: 2nd section) */}
      <About />

      {/* 3. Vision & Stats */}
      <VisionStats />

      {/* 4. Methodology */}
      <Methodology />

      {/* 5. Smart Contact Form */}
      <ContactForm />

      {/* Footer */}
      <footer className="text-foreground/50 bg-background border-brand-silver/10 relative overflow-hidden border-t py-8 text-center text-sm">
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
        <p className="relative z-10">
          © {new Date().getFullYear()} Infinisys. Tous droits réservés.
        </p>
      </footer>
    </>
  )
}
