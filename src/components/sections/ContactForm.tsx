'use client'

import { useActionState, useEffect, useRef } from 'react'
import { submitContactForm } from '@/actions/contact.action'
import { Send, Loader2, CheckCircle2, AlertCircle, Rocket, ArrowRight } from 'lucide-react'

export function ContactForm() {
  const [state, formAction, isPending] = useActionState(submitContactForm, {
    success: false,
    error: null,
    fieldErrors: {},
  })

  const formRef = useRef<HTMLFormElement>(null)

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset()
    }
  }, [state.success])

  return (
    <section
      id="contact"
      className="border-brand-silver/10 relative overflow-hidden border-t bg-[#050f16] py-32"
    >
      {/* Background glow for form */}
      <div className="bg-brand-azure/10 pointer-events-none absolute top-1/2 left-1/2 h-[800px] w-[800px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-[150px]"></div>

      <div className="relative z-10 container mx-auto max-w-4xl px-4">
        <div className="mb-16 flex flex-col items-center text-center">
          <div className="bg-brand-azure/20 border-brand-azure/50 glow-azure mb-6 flex h-16 w-16 items-center justify-center rounded-full border shadow-xl">
            <Rocket className="text-brand-azure" size={28} />
          </div>
          <h2 className="mb-6 text-4xl font-black tracking-tight text-white md:text-5xl lg:text-6xl">
            Prêt à lancer un projet <br />
            <span className="text-gradient-azure">Ultra-Performant ?</span>
          </h2>
          <p className="text-brand-silver mx-auto max-w-2xl text-xl">
            Un expert vous répond sous 4 heures pour propulser votre croissance.
          </p>
        </div>

        <form
          ref={formRef}
          action={formAction}
          className="glass-panel relative rounded-[40px] p-8 shadow-2xl md:p-14"
        >
          {state.success && (
            <div className="glow-azure mb-8 flex items-center gap-4 rounded-2xl border border-green-500/50 bg-green-500/10 p-6">
              <CheckCircle2 className="h-8 w-8 text-green-400" />
              <p className="text-lg font-bold text-white">
                Message envoyé ! Décollage imminent, nous vous contactons très vite.
              </p>
            </div>
          )}

          {state.error && !state.success && (
            <div className="mb-8 flex items-center gap-4 rounded-2xl border border-red-500/50 bg-red-500/10 p-6">
              <AlertCircle className="h-8 w-8 text-red-500" />
              <p className="text-lg font-bold text-red-200">{state.error}</p>
            </div>
          )}

          <div className="mb-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-3">
              <label htmlFor="name" className="text-brand-silver ml-2 font-bold">
                Identité
              </label>
              <input
                type="text"
                id="name"
                name="name"
                disabled={isPending}
                className="border-brand-silver/10 placeholder-brand-silver/30 focus:border-brand-azure focus:bg-brand-azure/5 glow-azure-focus w-full rounded-2xl border bg-white/5 px-6 py-4 text-white transition-all outline-none"
                placeholder="John Doe"
              />
              {state.fieldErrors?.name && (
                <p className="ml-2 font-medium text-red-400">{state.fieldErrors.name}</p>
              )}
            </div>

            <div className="flex flex-col gap-3">
              <label htmlFor="email" className="text-brand-silver ml-2 font-bold">
                Transmission (Email)
              </label>
              <input
                type="email"
                id="email"
                name="email"
                disabled={isPending}
                className="border-brand-silver/10 placeholder-brand-silver/30 focus:border-brand-azure focus:bg-brand-azure/5 glow-azure-focus w-full rounded-2xl border bg-white/5 px-6 py-4 text-white transition-all outline-none"
                placeholder="system@entreprise.com"
              />
              {state.fieldErrors?.email && (
                <p className="ml-2 font-medium text-red-400">{state.fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div className="mb-12 flex flex-col gap-3">
            <label htmlFor="pole" className="text-brand-silver ml-2 font-bold">
              Secteur Cible
            </label>
            <div className="relative">
              <select
                id="pole"
                name="pole"
                disabled={isPending}
                className="border-brand-silver/10 focus:border-brand-azure focus:bg-brand-azure/5 w-full cursor-pointer appearance-none rounded-2xl border bg-[rgba(255,255,255,0.05)] px-6 py-4 text-white transition-all outline-none"
              >
                <option value="" className="bg-[#050f16]">
                  Sélectionner le Hub...
                </option>
                <option value="IT" className="bg-[#050f16]">
                  Infrastructure IT & Sécurité
                </option>
                <option value="Digital" className="bg-[#050f16]">
                  Web & Agence Créative
                </option>
                <option value="Both" className="bg-[#050f16]">
                  Projet Global
                </option>
              </select>
            </div>
            {state.fieldErrors?.pole && (
              <p className="ml-2 font-medium text-red-400">{state.fieldErrors.pole}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="bg-brand-azure hover:bg-brand-azure/90 flex w-full items-center justify-center gap-3 rounded-2xl py-5 text-xl font-black text-white shadow-[0_0_40px_rgba(43,145,208,0.4)] transition-all hover:scale-[1.02] disabled:opacity-50 disabled:hover:scale-100"
          >
            {isPending ? (
              <>
                <Loader2 className="h-6 w-6 animate-spin" />
                Initialisation...
              </>
            ) : (
              <>
                Lancer la connexion
                <ArrowRight className="h-6 w-6" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
