import { puzlume } from './puzlume'

export type StoreApp = { name: string; desc: string; logo: string; to: string; appStore?: string; playStore?: string }

/**
 * Every app of ours, by product slug. The badges on the home page, footer,
 * product pages and case studies all read from here.
 * Each one shows an App Store badge: "Coming soon" until `appStore` has an address
 * that isn't listed as offline in data/liveLinks. Google Play shows only with a link.
 */
export const STORE_APPS: Record<string, StoreApp> = {
  'the-kada': {
    name: 'The Kada',
    desc: 'Order food, book a table or find a stay.',
    logo: '/products/the-kada-logo.webp',
    to: '/products/the-kada',
    appStore: 'https://apps.apple.com/in/app/the-kada/id6754100479',
    playStore: 'https://play.google.com/store/apps/details?id=com.thekada.app',
  },
  'kada-dine': {
    name: 'Kada Dine',
    desc: 'Billing, QR ordering and stock for restaurants.',
    logo: '/products/kada-dine-logo.webp',
    to: '/products/kada-dine',
    appStore: 'https://apps.apple.com/in/app/kada-dine-pos-qr/id6761130503',
    playStore: 'https://play.google.com/store/apps/details?id=com.kada.restaurant_os.vendor',
  },
  sellix: {
    name: 'Sellix',
    desc: 'Build and run your online shop.',
    logo: '/products/sellix-logo.webp',
    to: '/products/sellix',
    playStore: 'https://play.google.com/store/apps/details?id=com.sellrapp.app',
  },
  'kada-ledger': {
    name: 'Kada Ledger',
    desc: 'Khata, GST invoices and stock.',
    logo: '/products/kada-ledger-logo.svg',
    to: '/products/kada-ledger',
    playStore: 'https://play.google.com/store/apps/details?id=com.thekadaledger.app',
  },
  puzlume: {
    name: puzlume.name,
    desc: 'Block Puzzle, Ball Sort and Number Merge.',
    logo: puzlume.logo,
    to: puzlume.path,
    playStore: puzlume.playStore,
  },
  'kada-stay': {
    name: 'Kada Stay',
    desc: 'Front desk, rooms and rent for stays.',
    logo: '/products/kada-stay-logo.webp',
    to: '/products/kada-stay',
  },
  'kada-delivery': {
    name: 'Kada Delivery',
    desc: 'The rider app for The Kada.',
    logo: '/products/kada-delivery-logo.webp',
    to: '/products/kada-delivery',
  },
  sitecommons: {
    name: 'SiteCommons',
    desc: 'Tasks, site diaries and labour for builders.',
    logo: '/products/sitecommons-logo.svg',
    to: '/products/sitecommons',
  },
}
