'use server'

import { z } from 'zod'

const contactSchema = z.object({
  name: z.string().min(2, 'Le nom doit contenir au moins 2 caractères'),
  email: z.string().email('Veuillez entrer une adresse email valide'),
  pole: z.string().min(1, 'Veuillez sélectionner un pôle'),
})

export type ContactState = {
  success: boolean
  error: string | null
  fieldErrors?: {
    name?: string[]
    email?: string[]
    pole?: string[]
  }
}

export async function submitContactForm(
  prevState: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Add artificial delay for the Awwwards-feel smooth loading
  await new Promise((resolve) => setTimeout(resolve, 1000))

  const rawData = {
    name: formData.get('name'),
    email: formData.get('email'),
    pole: formData.get('pole'),
  }

  const validatedData = contactSchema.safeParse(rawData)

  if (!validatedData.success) {
    return {
      success: false,
      error: 'Veuillez corriger les erreurs dans le formulaire.',
      fieldErrors: validatedData.error.flatten().fieldErrors,
    }
  }

  try {
    // Usually we would use Resend here:
    // await resend.emails.send({ ... })
    // For this demonstration, we'll assume it works if validated.
    console.log('Form submission received:', validatedData.data)

    return {
      success: true,
      error: null,
      fieldErrors: {},
    }
  } catch (error) {
    return {
      success: false,
      error: "Une erreur est survenue lors de l'envoi. Veuillez réessayer plus tard.",
    }
  }
}
