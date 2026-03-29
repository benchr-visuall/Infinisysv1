import type { Metadata } from 'next'
import { Outfit } from 'next/font/google'
import './globals.css'
import { Navigation } from '@/components/layout/Navigation'
import { Footer } from '@/components/layout/Footer'
import { Loader } from '@/components/ui/Loader'

const outfit = Outfit({
  variable: '--font-outfit',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'Infinisys | Infrastructure IT & Agence Digitale',
  description:
    'Infinisys fusionne expertise technique et créativité. Solutions documentaires, cybersécurité, et création de plateformes web sur-mesure.',
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${outfit.variable} text-foreground bg-background selection:bg-brand-azure/30 font-sans antialiased selection:text-white`}
      >
        <Loader />
        <Navigation />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  )
}
