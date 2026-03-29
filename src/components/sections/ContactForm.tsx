'use client'

import { useActionState, useEffect, useRef } from 'react'
import { submitContactForm } from '@/actions/contact.action'
import { Send, Loader2, CheckCircle2, AlertCircle } from 'lucide-react'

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
    <section id="contact" className="bg-background border-brand-silver/20 border-t py-24">
      <div className="container mx-auto max-w-4xl px-4">
        <div className="mb-16 text-center">
          <h2 className="text-foreground mb-4 text-4xl font-bold md:text-5xl">Prêt à innover ?</h2>
          <p className="text-foreground/70 text-xl">
            Un expert vous répond sous 4 heures pour analyser vos défis.
          </p>
        </div>

        <form
          ref={formRef}
          action={formAction}
          className="dark:bg-foreground/5 border-brand-silver/30 rounded-3xl border bg-white p-8 shadow-xl md:p-12"
        >
          {state.success && (
            <div className="mb-8 flex items-center gap-3 rounded border-l-4 border-green-500 bg-green-50 p-4 text-green-800">
              <CheckCircle2 className="h-6 w-6" />
              <p className="font-medium">
                Message envoyé avec succès. Nous vous recontactons vite.
              </p>
            </div>
          )}

          {state.error && !state.success && (
            <div className="mb-8 flex items-center gap-3 rounded border-l-4 border-red-500 bg-red-50 p-4 text-red-800">
              <AlertCircle className="h-6 w-6" />
              <p className="font-medium">{state.error}</p>
            </div>
          )}

          <div className="mb-8 grid gap-8 md:grid-cols-2">
            <div className="flex flex-col gap-2">
              <label htmlFor="name" className="text-foreground font-medium">
                Nom complet
              </label>
              <input
                type="text"
                id="name"
                name="name"
                disabled={isPending}
                className="border-brand-silver/50 focus:border-brand-azure focus:ring-brand-azure/20 w-full rounded-lg border bg-transparent px-4 py-3 transition-all outline-none focus:ring-2"
                placeholder="Jean Dupont"
              />
              {state.fieldErrors?.name && (
                <p className="mt-1 text-sm text-red-500">{state.fieldErrors.name}</p>
              )}
            </div>

            <div className="flex flex-col gap-2">
              <label htmlFor="email" className="text-foreground font-medium">
                Adresse Email
              </label>
              <input
                type="email"
                id="email"
                name="email"
                disabled={isPending}
                className="border-brand-silver/50 focus:border-brand-azure focus:ring-brand-azure/20 w-full rounded-lg border bg-transparent px-4 py-3 transition-all outline-none focus:ring-2"
                placeholder="jean@entreprise.com"
              />
              {state.fieldErrors?.email && (
                <p className="mt-1 text-sm text-red-500">{state.fieldErrors.email}</p>
              )}
            </div>
          </div>

          <div className="mb-8 flex flex-col gap-2">
            <label htmlFor="pole" className="text-foreground font-medium">
              Pôle concerné
            </label>
            <select
              id="pole"
              name="pole"
              disabled={isPending}
              className="border-brand-silver/50 focus:border-brand-azure focus:ring-brand-azure/20 w-full appearance-none rounded-lg border bg-transparent px-4 py-3 transition-all outline-none focus:ring-2"
            >
              <option value="">Sélectionnez un pôle...</option>
              <option value="IT">Infrastructure IT & Cybersécurité</option>
              <option value="Digital">Agence Digital & Web</option>
              <option value="Both">Les deux</option>
            </select>
            {state.fieldErrors?.pole && (
              <p className="mt-1 text-sm text-red-500">{state.fieldErrors.pole}</p>
            )}
          </div>

          <button
            type="submit"
            disabled={isPending}
            className="bg-brand-azure hover:bg-brand-night flex w-full items-center justify-center gap-3 rounded-xl py-4 text-lg font-bold text-white transition-colors disabled:cursor-not-allowed disabled:opacity-70"
          >
            {isPending ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Envoi en cours...
              </>
            ) : (
              <>
                Envoyer ma demande
                <Send className="h-5 w-5" />
              </>
            )}
          </button>
        </form>
      </div>
    </section>
  )
}
