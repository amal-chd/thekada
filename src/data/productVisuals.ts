import type { ProductVisual } from '../components/site/ProductMedia'

const s = (path: string) => `/shots/products/${path}.webp`
const ph = (path: string, alt: string) => ({ src: s(path), alt })

/**
 * The lead visual and brand colours for each product. Shared by the product page
 * hero, the work grid and the case studies, so a new capture updates them all.
 */
export type ProductLook = {
  accent: string
  ink: string
  /** The full-bleed colour behind the page hero. */
  field: string
  /** A pale field, which takes dark text. */
  light?: boolean
  hero: ProductVisual
}

export const PRODUCT_LOOKS: Record<string, ProductLook> = {
  sitecommons: {
    accent: '#E9A23B', ink: '#A65B07', field: '#F3B04A', light: true,
    hero: { web: s('sitecommons/dashboard'), url: 'sitecommons.thekada.in', alt: 'SiteCommons home screen listing late tasks, deliveries and snags across two sites', phones: [ph('sitecommons/phone-home', 'SiteCommons on a site engineer’s phone')] },
  },
  sellix: {
    accent: '#2D7EF7', ink: '#1D5FD1', field: '#0B1B33',
    hero: { web: s('sellix/dashboard'), url: 'sellix.thekada.in', alt: 'Sellix dashboard with 30-day sales, orders to pack and top products', phones: [ph('sellix/phone-storefront', 'A Sellix storefront open on a phone')] },
  },
  'kada-ledger': {
    accent: '#C4532B', ink: '#B0441F', field: '#A63F1C',
    hero: { web: s('ledger/invoice'), url: 'ledger.thekada.in', alt: 'A GST invoice open in the Kada Ledger web dashboard', phones: [ph('ledger/phone-home', 'Kada Ledger app home showing the total to collect')] },
  },
  'the-kada': {
    accent: '#2563EB', ink: '#1D4ED8', field: '#1D4ED8',
    hero: { alt: 'The Kada app', phones: [ph('kada/phone-home', 'The Kada home screen with restaurants near Kakkanad'), ph('kada/phone-restaurant', 'A restaurant menu in The Kada'), ph('kada/phone-tracking', 'Tracking an order in The Kada')] },
  },
  'kada-dine': {
    accent: '#FF6B2B', ink: '#C2410C', field: '#B23A0B',
    hero: { alt: 'The Kada Dine app', phones: [ph('dine/phone-home', 'Kada Dine home with today’s sales and orders'), ph('dine/phone-pos', 'Billing in Kada Dine'), ph('dine/phone-kitchen', 'Kitchen tickets in Kada Dine')] },
  },
  'kada-stay': {
    accent: '#247CFF', ink: '#1D5FD1', field: '#CFE1FF', light: true,
    hero: { alt: 'The Kada Stay host app', phones: [ph('stay/phone-today', 'Today’s arrivals and rooms in Kada Stay'), ph('stay/phone-rooms', 'Room list in Kada Stay'), ph('stay/phone-rent', 'Monthly rent in Kada Stay')] },
  },
  'kada-delivery': {
    accent: '#0EA5E9', ink: '#0369A1', field: '#075985',
    hero: { alt: 'The Kada Rider app', phones: [ph('rider/phone-home', 'Kada Rider home screen'), ph('rider/phone-earnings', 'Earnings in Kada Rider'), ph('rider/phone-deliveries', 'Past deliveries in Kada Rider')] },
  },
  puzlume: {
    accent: '#7C4DDB', ink: '#6A3CC9', field: '#5B34B5',
    hero: { alt: 'Puzlume', phones: [ph('puzlume/map', 'The Puzlume level map'), ph('puzlume/ball-sort', 'A Ball Sort level in Puzlume'), ph('puzlume/block-puzzle', 'A Block Puzzle level in Puzlume')] },
  },
}

/** Product pages whose hero is dark enough for a white site header. */
export const DARK_FIELD_PATHS = Object.keys(PRODUCT_LOOKS).filter((k) => !PRODUCT_LOOKS[k].light).map((k) => `/products/${k}`)
