import { puzlume } from './puzlume'

export type StoreApp = { name: string; desc: string; logo: string; to: string; appStore?: string; playStore?: string }

/**
 * Every app of ours that people can download, by product slug. The badges on the
 * home page, footer, product pages and case studies all read from here.
 * An App Store address listed as offline in data/liveLinks shows as "Coming soon".
 */
export const STORE_APPS: Record<string, StoreApp> = {
  'the-kada': {
    name: 'The Kada',
    desc: 'Order food, book a table or find a stay.',
    logo: '/products/the-kada-logo.png',
    to: '/products/the-kada',
    appStore: 'https://apps.apple.com/in/app/the-kada/id6754100479',
    playStore: 'https://play.google.com/store/apps/details?id=com.thekada.app',
  },
  'kada-dine': {
    name: 'Kada Dine',
    desc: 'Billing, QR ordering and stock for restaurants.',
    logo: '/products/kada-dine-logo.png',
    to: '/products/kada-dine',
    appStore: 'https://apps.apple.com/in/app/kada-dine-pos-qr/id6761130503',
    playStore: 'https://play.google.com/store/apps/details?id=com.kada.restaurant_os.vendor',
  },
  puzlume: {
    name: puzlume.name,
    desc: 'Block Puzzle, Ball Sort and Number Merge.',
    logo: puzlume.logo,
    to: puzlume.path,
    playStore: puzlume.playStore,
  },
}
