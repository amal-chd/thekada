/**
 * Campaign posters from our social feed (Marketing/By_Brand), curated per page.
 * Files live in public/campaign as 720×900 WebP. Each `alt` repeats the
 * headline and supporting line baked into the poster, so screen readers and
 * search engines get the same message sighted visitors see.
 */
export type Poster = { src: string; alt: string; to?: string }

const p = (file: string, alt: string, to?: string): Poster => ({ src: `/campaign/${file}.webp`, alt, to })

/** Home page: client stories and the promises we make on every project. */
export const HOME_POSTERS: Poster[] = [
  p('kv-home-raman', 'Still sending wedding quotes on WhatsApp? We built Raman Caterings a website where clients can accept quotes online.', '/work/raman-caterings'),
  p('kv-home-taskpilot', 'What happened on site today? We built Task Pilot for Kurickal Developers to track tasks, attendance and site diaries.', '/work/task-pilot'),
  p('sc-5', 'Your crew is on site. You’re not. Read daily site updates from your desk with SiteCommons.', '/products/sitecommons'),
  p('kv-dine-kitchen', 'From table to kitchen. We built Kada Dine to send QR orders straight to the kitchen screen.', '/products/kada-dine'),
  p('kv-home-nexstep', 'Publish without waiting for a developer. We built NexStep Europe a website where staff can publish posts and manage enquiries.', '/work/nexstep-europe'),
  p('kv-stay-rooms', 'Which rooms are free tonight? We built Kada Stay so hosts can manage rooms, bookings and rent in one app.', '/products/kada-stay'),
  p('kv-sellix-link', 'One link for your whole shop. We built Sellix so sellers can share a full catalogue on WhatsApp.', '/products/sellix'),
  p('kv-home-quote', 'Before you pay, get it in writing. Your software proposal includes scope, milestones and a fixed price.', '/start-project'),
  p('kv-home-code', 'Who owns the code? You do. We put the code repository and project accounts in your name.'),
  p('kv-home-nda', 'Your idea can stay private. We can sign an NDA before your first call.', '/contact'),
  p('kv-home-support', 'Who fixes bugs after launch? We monitor your software, fix bugs and ship updates.'),
  p('kv-home-sentence', 'One sentence is enough. Tell us what slows your business down. We’ll start with a free call.', '/start-project'),
]

/** Service pages, keyed by service slug. */
export const SERVICE_POSTERS: Record<string, Poster[]> = {
  'web-development': [
    p('kv-web-1', 'Is Saturday still free? We build booking websites that show available dates before guests call.'),
    p('kv-web-2', 'Same order as last week? We build web portals where wholesale buyers can reorder in a few clicks.'),
    p('kv-web-3', 'Can I see my quote? We build websites where customers can review and accept estimates online.'),
  ],
  'mobile-development': [
    p('kv-mobile-1', 'One basket. Two screens. We connect your website and mobile app so shoppers can pick up where they left off.'),
    p('kv-mobile-2', 'No signal on site? We build mobile apps that save field reports offline and sync later.'),
    p('kv-mobile-3', 'Give customers a way to reschedule. We build apps with appointment reminders and a choice of new time slots.'),
  ],
  'saas-development': [
    p('kv-saas-1', 'Which feature would people pay for? We build the first version of your SaaS around that one job.'),
    p('kv-saas-2', 'What happens when a trial ends? We build subscription software with plan upgrades, billing and invoices.'),
    p('kv-saas-3', 'One platform. Separate workspaces. We build SaaS products where each client manages its own team and data.'),
  ],
  'enterprise-software': [
    p('kv-business-1', 'Can we promise that stock? We build inventory systems that separate reserved items from available stock.'),
    p('kv-business-2', 'Whose approval is missing? We build software that shows who needs to review each purchase request.'),
    p('kv-business-3', 'Why did we lose that deal? We build CRMs that record lost deals and show the reasons by sales stage.'),
  ],
  'business-automation': [
    p('kv-automation-1', 'Still typing totals from invoices? We build AI tools that read invoices and flag unclear amounts for review.'),
    p('kv-automation-2', 'Which requests need a person? We build AI assistants that answer routine questions and pass tricky ones to staff.'),
    p('kv-automation-3', 'Your Monday report, ready by breakfast. We automate weekly reports from the tools your team already uses.'),
  ],
  'ui-ux-design': [
    p('kv-design-1', 'Let users try it before you build it. We design clickable prototypes so you can test your app idea first.'),
    p('kv-design-2', 'Does checkout need all those fields? We redesign checkout forms so shoppers have less to type.'),
    p('kv-design-3', 'Why do these screens look unrelated? We create a shared design system for your website and app.'),
  ],
  'api-integrations': [
    p('kv-api-1', 'Paid, but still pending? We connect Razorpay to your app so payment updates reach the right order.'),
    p('kv-api-2', 'Your repair is ready. We connect your job system to WhatsApp so customers get pickup alerts.'),
    p('kv-api-3', 'Give drivers the right entrance. We connect map pins to delivery jobs so drivers can find the drop-off point.'),
  ],
  'cloud-devops': [
    p('kv-cloud-1', 'Still deploying by hand? We automate the steps that test and release your software.'),
    p('kv-cloud-2', 'Who spots an outage first? We set up monitoring to alert your team when your app goes down.'),
    p('kv-cloud-3', 'Could you restore yesterday’s data? We set up cloud backups and help you test recovery.'),
  ],
  'digital-marketing': [
    p('kv-marketing-1', 'Can nearby customers find you? We help local businesses show up in search for the services they offer.'),
    p('kv-marketing-2', 'Which ad brought the booking? We set up tracking that connects ad enquiries to confirmed sales.'),
    p('kv-marketing-3', 'What should we post next? We turn real customer questions into social content for your brand.'),
  ],
  'digital-transformation': [
    p('kv-transform-1', 'Which spreadsheet is right? We build one shared dashboard for sales, stock and orders.'),
    p('kv-transform-2', 'Who follows up tomorrow? We build custom CRMs that give every lead an owner and a next step.'),
    p('kv-transform-3', 'Who can see payroll? We build staff portals with separate permissions for each role.'),
  ],
}

/** Product pages, keyed by product slug. Only products with a full set get a gallery. */
export const PRODUCT_POSTERS: Record<string, Poster[]> = {
  'kada-dine': [
    p('dine-table7', 'What’s cooking at Table 7? Send orders straight to the kitchen with Kada Dine.'),
    p('dine-scan', 'Scan the menu. Skip the download. Guests can order from their own phones.'),
    p('dine-bills', 'One table. Three bills? How to handle a split without the scramble.'),
    p('dine-stock', 'The last lime shouldn’t be a surprise. Get low-stock alerts in Kada Dine.'),
    p('dine-menu', 'The fish changed. Did the menu? Update today’s catch on your QR menu.'),
    p('dine-doors', 'Your kitchen has three front doors. Dine-in, takeaway and online orders in one dashboard.'),
  ],
  sellix: [
    p('sellix-bio', 'Sellix — your bio can be a shop. Share one storefront link on Instagram.'),
    p('sellix-commission', 'Sellix — no commission per order. Run your store on a flat subscription.'),
    p('sellix-orders', 'Orders from three places? Manage store, WhatsApp and counter orders in one dashboard.'),
    p('sellix-bestseller', 'Sellix — what sold best this week? Find your top products in store analytics.'),
    p('sellix-coupon', 'Sellix — a coupon for your next sale. Create discount codes for your online shop.'),
    p('sellix-pocket', 'A shop small enough for your pocket. Manage products, stock and orders from your phone.'),
  ],
  'kada-ledger': [
    p('ledger-settled', '₹500 paid — is the bill settled? On a ₹1,250 bill, ₹750 is still due.'),
    p('ledger-baaki', 'How much is still due? Check the customer’s balance in Kada Ledger while they’re still at the counter.'),
    p('ledger-signal', 'No signal at the market? Record a credit sale offline with Kada Ledger on Android.'),
    p('ledger-money', 'How do you ask for money without making it awkward?'),
    p('ledger-owed', 'You owe ₹12,000. You’re owed ₹12,000. The supplier needs paying today; your customers pay next week.'),
    p('ledger-expenses', 'Where did the ₹80 go? Loading, parking, tea — small cash expenses belong in the day’s record.'),
  ],
  sitecommons: [
    p('sc-1', 'SiteCommons: one site, one daily update. Keep progress, photos and open tasks together.'),
    p('sc-2', 'Which photo goes with which job? Attach site photos to the day’s report.'),
    p('sc-3', 'Delayed by rain? Log the reason before tomorrow’s handover.'),
    p('sc-4', 'What’s still open? See which site tasks need follow-up.'),
    p('sc-5', 'Your crew is on site. You’re not. Read daily updates from your desk.'),
    p('sc-6', 'Who owns the next step? Assign the follow-up while logging the issue.'),
    p('sc-7', 'Before the crew heads home: record what changed, add a photo and name the next owner.'),
  ],
}
