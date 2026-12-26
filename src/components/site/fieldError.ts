import { createContext } from 'react'

/** The problem with a form: next to one field when `id` is set, otherwise above the form. */
export type FormError = { id?: string; text: string } | null

export const FieldErrorContext = createContext<FormError>(null)

/** Bring the visitor to the field that needs fixing. */
export function focusField(id: string) {
  const el = document.getElementById(id)
  el?.focus({ preventScroll: true })
  el?.scrollIntoView({ block: 'center' })
}
