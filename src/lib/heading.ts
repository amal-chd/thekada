/** One-sentence headings carry no full stop; "Every project. One workspace." keeps both. */
export function heading(text: string, before = ''): string {
  const body = text.trim().replace(/\.$/, '')
  return /[.?!]/.test(before + body) ? text : body
}
