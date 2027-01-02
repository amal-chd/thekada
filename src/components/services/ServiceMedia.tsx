import ProductMedia, { type ProductVisual } from '../site/ProductMedia'
import { PRODUCT_LOOKS } from '../../data/productVisuals'
import { SHOTS } from '../../data/agency'

const P = '/shots/products'
const BLUE = '#2563EB'

/** The real product screens that best show each practice. */
const MEDIA: Record<string, { accent: string; visual: ProductVisual }> = {
  'web-development': { accent: '#3F7D5B', visual: { web: '/shots/work/raman-quote.webp', url: 'ramancatering.vercel.app/request-quote', alt: 'Raman Caterings, a quotation request on the web', phones: [{ src: SHOTS.mOrderRest, alt: 'The Kada ordering site on a phone' }] } },
  'mobile-development': { accent: BLUE, visual: { alt: 'Three of our apps', phones: [{ src: SHOTS.customerHome, alt: 'The Kada customer app' }, { src: SHOTS.riderHome, alt: 'The Kada Rider app' }, { src: SHOTS.dineHome, alt: 'The Kada Dine restaurant app' }] } },
  'saas-development': { accent: PRODUCT_LOOKS.sellix.accent, visual: PRODUCT_LOOKS.sellix.hero },
  'enterprise-software': { accent: PRODUCT_LOOKS.sitecommons.accent, visual: PRODUCT_LOOKS.sitecommons.hero },
  'business-automation': { accent: '#0F8A6C', visual: { alt: 'Rent and stock that keep themselves up to date', phones: [{ src: SHOTS.hostRent, alt: 'Monthly rent for a hostel, billed together' }, { src: `${P}/dine/phone-stock.webp`, alt: 'Ingredients counted down as dishes sell' }, { src: SHOTS.hostResidents, alt: 'Residents and their beds' }] } },
  'ui-ux-design': { accent: '#7C4DDB', visual: { alt: 'Interface design', phones: [{ src: SHOTS.hostToday, alt: 'Kada Stay in light mode' }, { src: SHOTS.hostDark, alt: 'Kada Stay in dark mode' }, { src: SHOTS.hostLogin, alt: 'The Kada Stay sign-in screen' }] } },
  'digital-marketing': { accent: '#0EA5E9', visual: { web: '/shots/work/nexstep-dest.webp', url: 'nexstep-gilt.vercel.app/destinations', alt: 'NexStep Europe, a content page built to rank and convert' } },
  'api-integrations': { accent: BLUE, visual: { alt: 'Maps and payments inside our apps', phones: [{ src: `${P}/kada/phone-tracking.webp`, alt: 'A live map in The Kada' }, { src: SHOTS.dinePos, alt: 'Taking an order in Kada Dine' }] } },
  'digital-transformation': { accent: PRODUCT_LOOKS['kada-ledger'].accent, visual: PRODUCT_LOOKS['kada-ledger'].hero },
}
const FALLBACK = { accent: BLUE, visual: { web: SHOTS.webRestaurant, url: 'order.thekada.in/restaurant', alt: 'The Kada restaurant page', phones: [{ src: `${P}/kada/phone-restaurant.webp`, alt: 'The same restaurant in the app' }] } }

export default function ServiceMedia({ slug, eager, hero, className }: { slug: string; eager?: boolean; hero?: boolean; className?: string }) {
  const { accent, visual } = MEDIA[slug] ?? FALLBACK
  return <ProductMedia visual={visual} accent={accent} eager={eager} hero={hero} className={className} />
}
