/**
 * Outside addresses that returned an error page when last checked (2026-12-26).
 * Buttons that point at one are hidden, or use a fallback that works, so nobody
 * lands on an error. When a site is back, delete its line and the link returns.
 *
 * - *.vercel.app: 402 DEPLOYMENT_DISABLED (Vercel billing)
 * - order / host / partner.thekada.in: 404 DEPLOYMENT_NOT_FOUND
 * - App Store: both listings return 404
 */
const OFFLINE = [
  'https://kurickaldevelopers.vercel.app',
  'https://ramancatering.vercel.app',
  'https://nexstep-gilt.vercel.app',
  'https://inspiro26itfest.vercel.app',
  'https://whichott.vercel.app',
  'https://devflow-web-puce.vercel.app',
  'https://lunoo-two.vercel.app',
  'https://achuvijayan.vercel.app',
  'https://pranaroots.vercel.app',
  'https://elitecare-ten.vercel.app',
  'https://dandeliadventures.vercel.app',
  'https://sjcarabi.vercel.app',
  'https://vyoma-in.vercel.app',
  'https://order.thekada.in',
  'https://host.thekada.in',
  'https://partner.thekada.in',
  'https://apps.apple.com/in/app/kada-dine-pos-qr/id6761130503',
  'https://apps.apple.com/in/app/the-kada/id6754100479',
]

/** The URL if it works, otherwise undefined. */
export function live(url?: string): string | undefined {
  return url && !OFFLINE.some((o) => url.startsWith(o)) ? url : undefined
}
