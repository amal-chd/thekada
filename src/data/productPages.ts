import {
  BadgeCheck, BarChart3, BellRing, CalendarCheck, CalendarDays, Camera, ClipboardList, CreditCard, FileText,
  Gift, Globe, Headphones, Landmark, LifeBuoy, Lock, MapPin, MessageSquare, Navigation, Percent, Printer,
  QrCode, Receipt, Search, ShieldAlert, ShieldCheck, Star, Store, Tag, Truck, Undo2, Users, Utensils, Wallet,
  Wrench,
  Eye, Volume2, WifiOff,
} from 'lucide-react'
import type { ProductConfig } from '../components/products/ProductLayout'
import { PARTNER_CHAT } from './agency'
import { STORE_APPS } from './storeLinks'

const s = (path: string) => `/shots/products/${path}.webp`
const ph = (path: string, alt: string) => ({ src: s(path), alt })

/**
 * Product copy.
 *
 * Rule for this file: every fact has to be something we can point at in the
 * product or on its own website. No invented adoption numbers, ratings, revenue
 * lifts or response times. Prices were checked against each product's live
 * pricing page on 2026-12-28; Kada Stay's come from the platform plan catalogue.
 * Screens use demo accounts, never a customer's data.
 */
export const productPages: Record<string, ProductConfig> = {
  // ─────────────────────────── SITECOMMONS ───────────────────────────
  sitecommons: {
    slug: 'sitecommons', name: 'SiteCommons', kind: 'Construction management',
    title: { pre: 'Know what happened on', accent: 'every site today' },
    subtitle: 'Tasks, site diaries, labour, materials and costs in one place, for the office and the people on site. Built for contractors and builders who run more than one job.',
    primaryCta: { label: 'Start free trial', href: 'https://sitecommons.thekada.in/register' },
    secondaryCta: { label: 'Book a walkthrough', to: '/contact' },
    ctaNote: '14 days free with every module. No card needed.',
    facts: [
      { value: 'Whole team', label: 'One price, not per person' },
      { value: 'Office and site', label: 'Works on the web and on phones' },
      { value: 'Excel in', label: 'Bring your BOQ as it is' },
      { value: 'WhatsApp out', label: 'Share the daily report as a PDF' },
    ],
    chapters: [
      {
        eyebrow: 'Tasks and sign-off',
        title: 'Done means someone checked it',
        body: 'Give each job an owner and a due date. When the crew marks it finished it moves to “To check”, and it only closes when the person responsible signs it off.',
        points: ['In progress, To check, Done: one board for every site', 'Subtasks, photos and comments kept on the task', 'Late work rises to the top of your home screen'],
        visual: { web: s('sitecommons/tasks'), url: 'sitecommons.thekada.in/tasks', alt: 'SiteCommons task board with In progress, To check and Done columns', phones: [ph('sitecommons/phone-tasks', 'My tasks on a site engineer’s phone')] },
      },
      {
        eyebrow: 'Site diary',
        title: 'A daily report that writes most of itself',
        body: 'The site engineer logs work done, workers, weather and delays from a phone. The office reads every site in one list, and can send any day as a PDF or on WhatsApp.',
        points: ['Workers, weather, progress, issues and safety talks', 'Every entry dated and kept, so disputes have a record', 'See which sites have not logged today'],
        visual: { web: s('sitecommons/site-diary'), url: 'sitecommons.thekada.in/diary', alt: 'Site diary entries from two sites in December 2026', phones: [ph('sitecommons/phone-diary', 'Writing the site diary on a phone')] },
      },
      {
        eyebrow: 'BOQ and cost control',
        title: 'Find out about an overrun while you can still fix it',
        body: 'Import the BOQ from Excel and enter the quantity done. SiteCommons compares the value of work finished with what you have spent, and works out the likely final cost.',
        points: ['Work done, spent and likely final cost side by side', 'Labour, materials and expenses count as project cost', 'Export the sheet back to Excel at any time'],
        visual: { web: s('sitecommons/boq'), url: 'sitecommons.thekada.in/boq', alt: 'BOQ and costing with work done, spent and likely final cost', crop: s('sitecommons/boq-m') },
      },
      {
        eyebrow: 'Labour and materials',
        title: 'Count the crew and the cement once',
        body: 'Mark the muster by trade and contractor each morning, and record stock in and out as it moves. Wages, balances and stock value follow from the same entries.',
        points: ['Daily register by trade, with overtime', 'What each contractor earned, was paid and is owed', 'Stock per site, with requests and purchase orders'],
        visual: { web: s('sitecommons/materials'), url: 'sitecommons.thekada.in/materials', alt: 'Materials in stock with quantities received, used and their value', phones: [ph('sitecommons/phone-manpower', 'Marking the day’s crew by trade on a phone')] },
      },
    ],
    steps: {
      title: 'Start with one real project',
      items: [
        { title: 'Create your workspace', desc: 'Sign up and add your first site. The trial has every module switched on.' },
        { title: 'Bring your BOQ', desc: 'Upload the Excel sheet you already have, or start with tasks and add it later.' },
        { title: 'Invite the site', desc: 'Engineers, supervisors and the accountant each see what their role needs.' },
        { title: 'Read the first diary', desc: 'Ask one engineer to log today. You will have your first site report by evening.' },
      ],
    },
    extras: {
      title: 'The rest of the job is in here too',
      items: [
        { Icon: MapPin, title: 'GPS attendance', desc: 'Check-in is matched to the site’s boundary at that moment. Nobody is tracked through the day.' },
        { Icon: BadgeCheck, title: 'Inspections and snags', desc: 'Pour checks and punch lists with pass, fail and photos.' },
        { Icon: CalendarDays, title: 'Timeline and milestones', desc: 'A Gantt view that shows which task is holding up the next one.' },
        { Icon: FileText, title: 'Drawings and RFIs', desc: 'Drawings, documents and questions kept with the project.' },
        { Icon: ShieldAlert, title: 'Safety', desc: 'Incidents and near misses, each with an action and an owner.' },
        { Icon: Wallet, title: 'Site cash', desc: 'What was received, what was spent and what is left in hand.' },
        { Icon: Wrench, title: 'Machinery and tools', desc: 'Where each asset is and who has it.' },
        { Icon: Users, title: 'Leave and payslips', desc: 'Leave requests, performance and salary slips for your own staff.' },
        { Icon: MessageSquare, title: 'Project chat', desc: 'A chat for each project, so decisions leave the WhatsApp group.' },
      ],
    },
    audiences: {
      title: 'Who uses SiteCommons',
      items: [
        { label: 'Building contractors', desc: 'Several sites and trades running at once.' },
        { label: 'Real estate developers', desc: 'Progress and cost across every project.' },
        { label: 'Interior and fit-out', desc: 'Short jobs, many trades, long snag lists.' },
        { label: 'Roads and infrastructure', desc: 'Spread-out crews and heavy equipment.' },
      ],
    },
    pricing: {
      title: 'One price for the whole team',
      subtitle: 'Bring the supervisor, the accountant and the client, and pay the same.',
      plans: [
        { name: 'Starter', monthly: 1499, annual: 1249, yearly: 14990, note: 'For one contractor with a few sites and a small team.', features: ['Up to 10 people, 5 projects', 'Tasks and approvals', 'Daily site diary', 'GPS attendance', 'Drawings, timeline and chat'] },
        { name: 'Professional', monthly: 3999, annual: 3333, yearly: 39990, popular: true, note: 'For builders running several sites with labour and material.', features: ['Up to 40 people, 25 projects', 'Everything in Starter', 'Materials and labour', 'Inspections and punch lists', 'Purchases, leave and reports'] },
        { name: 'Business', monthly: 8999, annual: 7499, yearly: 89990, note: 'For companies that control cost against a BOQ.', features: ['Up to 150 people, unlimited projects', 'Everything in Professional', 'BOQ and cost control', 'Salary slips and audit trail', 'Priority support'] },
        { name: 'Enterprise', monthly: null, annual: null, note: 'For larger teams with their own IT and terms.', features: ['More than 150 people', 'Everything in Business', 'Single sign-on and ERP links, agreed with you'] },
      ],
      footnote: 'Prices include GST. During the 14-day trial you have every module.',
      cta: { label: 'Start free trial', href: 'https://sitecommons.thekada.in/register' },
    },
    faqs: [
      { q: 'What is SiteCommons?', a: 'Construction management software for contractors, builders and developers. It keeps tasks, site diaries, labour, materials, inspections, drawings and costs in one place, on the web and on phones.' },
      { q: 'Are the Android and iPhone apps out?', a: 'They are coming soon to Google Play and the App Store. Until then SiteCommons runs in the browser on any phone, so your site team can start today.' },
      { q: 'Can we bring our BOQ from Excel?', a: 'Yes. Import the sheet, check the items, and enter quantities as work is finished. You can export it again whenever you like.' },
      { q: 'What happens when the trial ends?', a: 'Pick a plan to carry on. If you do nothing, your workspace becomes read-only. You can still sign in, read and export, and nothing is deleted.' },
      { q: 'Does GPS attendance track my staff all day?', a: 'No. The phone records its location only when someone checks in or out, and SiteCommons checks it against the site’s boundary.' },
      { q: 'Where did it come from?', a: 'It grew out of Task Pilot, the system we built for Kurickal Developers. SiteCommons takes the same idea and opens it to any builder.' },
    ],
    ctaTitle: 'Try it on a site you are running now.',
    ctaSub: 'You will learn more from one week of diaries than from any demo.',
    related: ['kada-ledger', 'kada-dine', 'sellix'],
    seo: { title: 'SiteCommons: Construction Management Software', description: 'Tasks with sign-off, site diaries, labour, materials and BOQ cost control for contractors and builders. One price for the whole team, 14 days free.' },
  },

  // ─────────────────────────── SELLIX ───────────────────────────
  sellix: {
    slug: 'sellix', name: 'Sellix', kind: 'Online store builder',
    title: { pre: 'Your shop, online.', accent: 'Keep every rupee.' },
    subtitle: 'Build a store with your own name on it, share one link on WhatsApp and Instagram, and manage every order in one place. You pay a flat price and no commission.',
    primaryCta: { label: 'Start free trial', href: 'https://sellix.thekada.in/signup' },
    secondaryCta: { label: 'Read the case study', to: '/work/sellix' },
    ctaNote: '14 days free, no card. Then from ₹149 a month.',
    facts: [
      { value: '0%', label: 'Commission on every sale' },
      { value: '250', label: 'Store themes, all included' },
      { value: 'UPI, card, COD', label: 'Ways your customers can pay' },
      { value: 'Phone or web', label: 'Run the shop from either' },
    ],
    chapters: [
      {
        eyebrow: 'Your store',
        title: 'A real shop, not a list of photos',
        body: 'Pick a theme, add your name and products, and see the store change as you edit. Customers can browse, search and check out without installing anything.',
        points: ['Live editor for colours, text and layout', 'Sizes, colours and stock for each product', 'Bring a full catalogue in from a CSV file'],
        visual: { web: s('sellix/storefront'), url: 'your-shop.sellix.thekada.in', alt: 'A pottery shop built with Sellix', phones: [ph('sellix/theme-33', 'The same shop on a phone, in another theme')] },
      },
      {
        eyebrow: 'WhatsApp orders',
        title: 'Orders arrive complete, not in ten messages',
        body: 'Customers fill the bag on your store and send it to you on WhatsApp with the items, the address and the total already written. The same order is waiting in your dashboard.',
        points: ['Items, sizes, address and total in one message', 'A payment link and a tracking link for each order', 'Store, WhatsApp and counter orders in one list'],
        visual: { alt: 'A Sellix order on WhatsApp', phones: [ph('sellix/phone-whatsapp', 'A complete order received on WhatsApp')], card: ph('sellix/order', 'The same order in Sellix, paid by UPI and ready to ship') },
      },
      {
        eyebrow: 'Dashboard',
        title: 'What sold, what to pack, who to answer',
        body: 'The home screen starts with the work: orders to pack, messages to answer and products running low. Sales and best sellers are right beside it.',
        points: ['Sales, orders and visits by day, week or quarter', 'Customers and repeat buyers from real orders', 'GST invoices, discount codes and reviews'],
        visual: { web: s('sellix/dashboard'), url: 'sellix.thekada.in/dashboard', crop: s('sellix/dashboard-m'), alt: 'Sellix dashboard with sales, a to-do list and latest orders' },
      },
    ],
    gallery: {
      eyebrow: 'Themes', title: 'Start from a store that already looks right', subtitle: 'A few of the 250 themes that come with every plan. Switch at any time; your products stay put.',
      items: [
        { src: s('sellix/theme-8'), label: 'Groceries' }, { src: s('sellix/theme-71'), label: 'Jewellery' }, { src: s('sellix/theme-150'), label: 'Bakery' },
        { src: s('sellix/theme-14'), label: 'Streetwear' }, { src: s('sellix/theme-33'), label: 'Home and pottery' }, { src: s('sellix/theme-40'), label: 'Fashion' },
        { src: s('sellix/theme-64'), label: 'Spices and tea' }, { src: s('sellix/theme-125'), label: 'Fine jewellery' }, { src: s('sellix/theme-148'), label: 'Gourmet food' },
      ],
    },
    steps: {
      title: 'From sign-up to first order',
      items: [
        { title: 'Say what you sell', desc: 'Name the shop and pick a category. Sellix suggests themes that fit.' },
        { title: 'Make it look like you', desc: 'Add your logo and colours, and watch the store update as you go.' },
        { title: 'Add your products', desc: 'Take photos on your phone, or import the list from a CSV file.' },
        { title: 'Share the link', desc: 'Put it in your bio and on WhatsApp. Take payment and book the courier from the order.' },
      ],
    },
    extras: {
      title: 'Everything else a shop needs',
      items: [
        { Icon: Landmark, title: 'UPI to your own account', desc: 'Payments to your UPI ID come straight to you, with no gateway fee.' },
        { Icon: Truck, title: 'Courier booking', desc: 'Book Delhivery or Shiprocket from the order and send the tracking link.' },
        { Icon: Globe, title: 'Your own domain', desc: 'Run the store at yourshop.com on the Growth plan.' },
        { Icon: Tag, title: 'Discount codes', desc: 'Make a code for a festival, a reel or a regular customer.' },
        { Icon: Star, title: 'Reviews', desc: 'Collect reviews from people who bought from you.' },
        { Icon: Users, title: 'A team', desc: 'Give up to 10 people their own sign-in on the Growth plan.' },
      ],
    },
    audiences: {
      title: 'Made for independent sellers',
      items: [
        { label: 'Instagram sellers', desc: 'One link in the bio in place of “DM for price”.' },
        { label: 'Boutiques', desc: 'Sizes, colours and new arrivals, always current.' },
        { label: 'Home businesses', desc: 'Bakers, makers and growers taking orders by the day.' },
        { label: 'Local shops', desc: 'A catalogue regulars can order from.' },
      ],
    },
    pricing: {
      title: 'Two simple plans, no commission',
      subtitle: 'Try every feature for 14 days, then pay a flat price and keep what you earn.',
      plans: [
        { name: 'Starter', monthly: 149, annual: 125, yearly: 1499, note: 'Everything you need to sell online.', features: ['Unlimited products and orders', 'All 250 themes and the editor', 'UPI, cards, COD and WhatsApp orders', 'Delivery charges, pickup and tracking', 'GST invoices, codes and reviews'] },
        { name: 'Growth', monthly: 399, annual: 333, yearly: 3999, popular: true, note: 'For shops with their own brand and a team.', features: ['Everything in Starter', 'Your own domain', 'Delhivery and Shiprocket booking', 'Gift cards and store credit', 'Up to 10 team members'] },
      ],
      footnote: 'Prices include GST. Card payments go through your own Razorpay account and its fees.',
      cta: { label: 'Start free trial', href: 'https://sellix.thekada.in/signup' },
    },
    faqs: [
      { q: 'What is Sellix?', a: 'An online store builder for independent shops and sellers. You get a storefront, a product catalogue, orders, payments, delivery and customer records in one place.' },
      { q: 'Does Sellix take a cut of my sales?', a: 'No. Sellix charges 0% commission on both plans. If you take cards, your payment provider charges its own processing fee.' },
      { q: 'Do I need to know how to code or design?', a: 'No. Choose a theme, add your details and products, and publish. You can do all of it from a phone.' },
      { q: 'Can I use my own domain?', a: 'Yes, on the Growth plan. Every store also gets its own Sellix link straight away.' },
      { q: 'What happens after the trial?', a: 'Choose Starter or Growth to keep the store online. If you don’t, the store goes offline, but your products, orders and settings are kept.' },
      { q: 'Is there an app?', a: 'Yes. The Android app is on Google Play, and the web dashboard works in any browser. The iPhone app is coming soon.' },
    ],
    ctaTitle: 'Open your shop this week.',
    ctaSub: 'Every feature is free for 14 days, and there is nothing to cancel if it isn’t for you.',
    related: ['kada-ledger', 'the-kada', 'kada-dine'],
    seo: { title: 'Sellix: Online Store Builder With 0% Commission', description: 'Build an online shop, take UPI, card and WhatsApp orders, and pay no commission. 250 themes, 14 days free, then from ₹149 a month.' },
  },

  // ─────────────────────────── KADA LEDGER ───────────────────────────
  'kada-ledger': {
    slug: 'kada-ledger', name: 'Kada Ledger', kind: 'Khata, billing and stock',
    title: { pre: 'Your khata, billing and stock', accent: 'in one place' },
    subtitle: 'Write down who owes you, send a polite reminder with a UPI link, and make GST invoices from the same app. Made in Kerala for shops that sell on credit.',
    primaryCta: { label: 'Start free', href: 'https://ledger.thekada.in' },
    secondaryCta: { label: 'See the plans', to: '#pricing' },
    ctaNote: 'The khata is free with no limits. No card needed.',
    facts: [
      { value: 'Free khata', label: 'Unlimited customers and entries' },
      { value: 'UPI link', label: 'In every payment reminder' },
      { value: 'GST invoices', label: 'With HSN, CGST, SGST and IGST' },
      { value: 'Android + web', label: 'One account on both' },
    ],
    chapters: [
      {
        eyebrow: 'Customer and supplier khata',
        title: 'Know who owes what before they leave the counter',
        body: 'Add credit or a payment in a few taps. Every balance is current, overdue names are marked, and you see what you owe suppliers next to what customers owe you.',
        points: ['Due dates, overdue labels and credit limits', 'Separate khata for customers and suppliers', 'Search by name or phone number'],
        visual: { alt: 'Kada Ledger on Android', phones: [ph('ledger/phone-khata', 'Customer balances with overdue and over-limit labels'), ph('ledger/phone-home', 'Home screen with the total to collect today')] },
      },
      {
        eyebrow: 'GST billing',
        title: 'Invoices your accountant won’t send back',
        body: 'Pick the customer and the items, and the tax is worked out for you. Print the invoice, save it as a PDF or send it on WhatsApp.',
        points: ['HSN codes, tax split and place of supply filled in', 'Numbered by financial year', 'Cancelled invoices stay on record'],
        visual: { web: s('ledger/invoice-pane'), url: 'ledger.thekada.in/billing', crop: s('ledger/invoice-m'), alt: 'A tax invoice for a kirana store with CGST and SGST' },
      },
      {
        eyebrow: 'Stock',
        title: 'Stock that goes down when you bill',
        body: 'Each invoice takes its items out of stock. You see what is left, what it is worth at purchase price, and what to order before the shelf is empty.',
        points: ['A low-stock alert you set for each item', 'History of every sale and stock-in', 'Sale price and purchase price side by side'],
        visual: { web: s('ledger/inventory-pane'), url: 'ledger.thekada.in/items', crop: s('ledger/inventory-m'), alt: 'Coconut oil with four bottles left and its stock history' },
      },
      {
        eyebrow: 'Entries you can trust',
        title: 'Fix a mistake without hiding it',
        body: 'Typed the wrong amount? Undo it. The entry is reversed and both lines stay in the history, so you and your customer always see the same story.',
        points: ['Undo keeps the original on record', 'PDF statements for any customer', 'PIN, fingerprint or face lock on the app'],
        visual: { alt: 'Adding and undoing an entry', phones: [ph('ledger/phone-entry', 'Recording a payment to a supplier'), ph('ledger/phone-undo', 'A reversed entry kept in the history')] },
      },
    ],
    steps: {
      title: 'Move off paper in an afternoon',
      items: [
        { title: 'Create a free account', desc: 'On the web or in the Android app. No card, no call from sales.' },
        { title: 'Copy today’s balances', desc: 'Add each customer with the amount in your book. Old pages can stay on the shelf.' },
        { title: 'Write new entries here', desc: 'Credit and payments take a few taps at the counter.' },
        { title: 'Send the first reminder', desc: 'WhatsApp opens with the balance and a UPI link for the exact amount.' },
      ],
    },
    extras: {
      title: 'Small things that save the evening',
      items: [
        { Icon: BellRing, title: 'Reminders that stay polite', desc: 'The message is written for you, on WhatsApp or SMS.' },
        { Icon: Receipt, title: 'GSTR-1 summary', desc: 'A monthly working summary with CSV files for your accountant.' },
        { Icon: BarChart3, title: 'Reports', desc: 'Credit given, money collected and expenses over time.' },
        { Icon: Camera, title: 'Bill photos', desc: 'Attach the paper bill to the entry on Pro.' },
        { Icon: Undo2, title: 'Backup', desc: 'Your books are kept online, so a lost phone is not a lost khata.' },
        { Icon: Lock, title: 'App lock', desc: 'Keep balances private at a busy counter.' },
      ],
    },
    audiences: {
      title: 'For any shop with a credit book',
      items: [
        { label: 'Kirana and general stores', desc: 'Daily credit for regular families.' },
        { label: 'Wholesalers', desc: 'Large balances, due dates and credit limits.' },
        { label: 'Medical and hardware shops', desc: 'GST bills and stock in the same place.' },
        { label: 'Service businesses', desc: 'What each client owes, and since when.' },
      ],
    },
    pricing: {
      title: 'Start with a free khata',
      subtitle: 'Pro is for shops that bill every day. New accounts get 14 days of Pro, then move to Free.',
      plans: [
        { name: 'Free', monthly: 0, annual: 0, note: 'Run your khata, and bill a little.', features: ['Unlimited customers, suppliers and entries', 'Due dates, overdue list and credit limits', 'WhatsApp and SMS reminders with UPI links', 'PDF statements and reports', '20 invoices a month, 50 items'] },
        { name: 'Pro', monthly: null, annual: null, priceLabel: 'In the Android app', popular: true, note: 'For shops that bill every day. The app shows the current price, and Pro then works on the web too.', features: ['Everything in Free', 'Unlimited invoices and items', 'GSTR-1 summary with CSV downloads', 'Bill photos on entries', 'Follow-ups and overdue balances by age'] },
      ],
      cta: { label: 'Create a free account', href: 'https://ledger.thekada.in' },
    },
    faqs: [
      { q: 'What is Kada Ledger?', a: 'A digital khata for shops and small businesses. It records credit and payments, sends reminders with a UPI link, makes GST invoices and keeps stock, on Android and on the web.' },
      { q: 'Is it really free?', a: 'Yes. The khata, reminders and statements have no limits and no card is needed. Free also includes 20 invoices a month and 50 items. Pro removes those limits.' },
      { q: 'What if I lose my phone?', a: 'Sign in on another phone or on the web and your books are there. The records are stored in your account, not only on the device.' },
      { q: 'How do reminders work?', a: 'Tap a customer and choose WhatsApp or SMS. The message opens already written, with the balance and a UPI link for that amount. Nothing is sent until you press send.' },
      { q: 'Does it file my GST return?', a: 'No. It prepares a GSTR-1 summary from your invoices, with CSV files. You or your accountant review it and file on the GST portal.' },
      { q: 'Is there an iPhone app?', a: 'It is coming soon to the App Store. Until then, use Kada Ledger in the browser on your iPhone.' },
    ],
    ctaTitle: 'Close the paper khata tonight.',
    ctaSub: 'Add your first five customers and see tomorrow’s balances add themselves up.',
    related: ['sellix', 'kada-dine', 'sitecommons'],
    seo: { title: 'Kada Ledger: Free Digital Khata, GST Billing and Stock', description: 'A free khata for shops: customer and supplier credit, WhatsApp reminders with a UPI link, GST invoices and stock on Android and web.' },
  },

  // ─────────────────────────── KADA DINE ───────────────────────────
  'kada-dine': {
    slug: 'kada-dine', name: 'Kada Dine', kind: 'Restaurant POS',
    title: { pre: 'Every order in your restaurant,', accent: 'on one screen' },
    subtitle: 'Counter bills, table QR orders and delivery orders from The Kada all reach the same kitchen. Stock, staff and the day’s sales stay in step.',
    primaryCta: { label: 'Create your account', href: 'https://kadadine.thekada.in' },
    secondaryCta: { label: 'See the plans', to: '#pricing' },
    ctaNote: 'From ₹399 a month, billed yearly. No setup fee and no commission.',
    facts: [
      { value: '0%', label: 'Commission on your orders' },
      { value: 'QR menu', label: 'And GST billing on every plan' },
      { value: 'Your devices', label: 'Runs on the phone or tablet you have' },
      { value: 'Any time', label: 'Cancel when you like' },
    ],
    chapters: [
      {
        eyebrow: 'Billing',
        title: 'A bill in a few taps, even at eight on a Saturday',
        body: 'Pick the table or takeaway, tap the dishes, take the payment. Tax is worked out on the bill, and the kitchen gets its ticket as the order is placed.',
        points: ['Dine-in, takeaway and delivery from one counter', 'Cash, UPI or card, with GST on every bill', 'Loyalty points added as the customer pays'],
        visual: { alt: 'Billing in Kada Dine', phones: [ph('dine/phone-pos', 'Billing at the counter in Kada Dine'), ph('dine/phone-home', 'Today’s sales and orders on the home screen')] },
      },
      {
        eyebrow: 'Kitchen and orders',
        title: 'The kitchen sees it the moment it is ordered',
        body: 'New orders show up on the kitchen screen with the table, the dishes and any note. Move them from new to ready, and the floor knows what to carry.',
        points: ['One queue for counter, QR and online orders', 'Time since the order, so nothing is forgotten', 'No paper slips to lose'],
        visual: { alt: 'Kitchen screen in Kada Dine', phones: [ph('dine/phone-kitchen', 'Live tickets on the kitchen screen'), ph('dine/phone-orders', 'Orders from every channel in one list')] },
      },
      {
        eyebrow: 'Tables and QR menu',
        title: 'Guests scan, order and carry on talking',
        body: 'Print a QR code for each table. Guests open your menu in the browser, order from their own phone and call for another round without waving at anyone.',
        points: ['No app for guests to download', 'Mark a dish sold out and the menu follows', 'See which tables are free, seated or booked'],
        visual: { alt: 'Tables in Kada Dine', phones: [ph('dine/phone-tables', 'Table view with free and occupied tables')] },
      },
      {
        eyebrow: 'Stock and reports',
        title: 'Know what the day really earned',
        body: 'Link dishes to ingredients and stock goes down as they sell. Add expenses and purchase orders, and the report shows what is left after costs.',
        points: ['Low-stock alerts before the dinner rush', 'Recipes, purchase orders and expenses', 'Sales reports as PDF or CSV'],
        visual: { alt: 'Stock and reports in Kada Dine', phones: [ph('dine/phone-reports', 'Earnings for the restaurant in Kada Dine'), ph('dine/phone-stock', 'Ingredients in stock with low items marked')] },
      },
    ],
    steps: {
      title: 'Open for orders without a day of typing',
      items: [
        { title: 'Create your account', desc: 'Add the outlet, your GST details and your documents for verification.' },
        { title: 'Photograph the menu', desc: 'Kada Dine drafts the dishes and prices from the photo. You check them.' },
        { title: 'Set the tables', desc: 'Add tables, print the QR codes and give each staff member a role.' },
        { title: 'Take the first order', desc: 'Bill at the counter, or scan table 1 yourself and watch it reach the kitchen.' },
      ],
    },
    extras: {
      title: 'And the parts guests never see',
      items: [
        { Icon: Users, title: 'Staff and shifts', desc: 'Roles, shifts and attendance, so each person sees what they need.' },
        { Icon: CalendarCheck, title: 'Reservations', desc: 'Tables booked in The Kada app show up next to your walk-ins.' },
        { Icon: Star, title: 'Customers and reviews', desc: 'Who comes back, what they order and what they said.' },
        { Icon: Store, title: 'More than one outlet', desc: 'Separate menus, staff and stock, with the owner seeing all of them.' },
        { Icon: Printer, title: 'Bills and kitchen tickets', desc: 'Print on a thermal printer or share the bill from the phone.' },
        { Icon: LifeBuoy, title: 'Kada Assist', desc: 'Ask how to do something in the app, and reach our team when you need a person.' },
      ],
    },
    audiences: {
      title: 'Built for every kind of kitchen',
      items: [
        { label: 'Cafés and bakeries', desc: 'Quick counter bills and open tables.' },
        { label: 'Family restaurants', desc: 'Table plans, QR menus and reservations.' },
        { label: 'Quick-service counters', desc: 'Fast bills and a clear kitchen queue.' },
        { label: 'Cloud kitchens', desc: 'Online orders and stock from one screen.' },
      ],
    },
    pricing: {
      title: 'Simple pricing, zero commission',
      subtitle: 'A flat price for the software. What you sell is yours.',
      plans: [
        { name: 'Starter', monthly: 499, annual: 399, yearly: 4788, note: 'For cafés and small restaurants getting started.', features: ['One outlet, up to 3 devices', 'QR menu and table ordering', 'GST billing and kitchen tickets', 'Basic stock and reports', 'Staff attendance'] },
        { name: 'Growth', monthly: 899, annual: 699, yearly: 8388, popular: true, note: 'For growing restaurants with a busy kitchen.', features: ['Up to 5 outlets, unlimited devices', 'Kitchen display with timers', 'Low-stock alerts', 'Customers and loyalty points', 'Expenses and profit reports'] },
        { name: 'Enterprise', monthly: null, annual: null, note: 'For groups, hotel chains and franchises.', features: ['More than 5 outlets', 'Reports across every location', 'Stock transfers between branches', 'Custom integrations', 'Onboarding and training'] },
      ],
      footnote: 'No setup fee, and you can cancel any time. Plans are bought on the Kada Dine site, which always shows the current price.',
      cta: { label: 'See plans on Kada Dine', href: 'https://kadadine.thekada.in/pricing' },
    },
    faqs: [
      { q: 'What is Kada Dine?', a: 'A cloud POS and management app for restaurants, cafés and food outlets. It covers GST billing, QR table ordering, the kitchen screen, tables, stock, staff and reports, as a mobile app with a web dashboard.' },
      { q: 'Do I need a special billing machine?', a: 'No. It runs on the phone, tablet or computer you already have. Add a thermal printer if you want paper bills.' },
      { q: 'Can I bring my existing menu?', a: 'Yes. Take a photo of the printed menu and Kada Dine drafts the dishes, sections and prices for you to check before anything goes live.' },
      { q: 'Do guests need an app to order from the table?', a: 'No. The QR code opens your menu in the phone’s browser. The order goes to your kitchen and to the bill for that table.' },
      { q: 'Does Kada Dine take commission?', a: 'No. Kada Dine is a flat monthly or yearly plan with no commission on your orders.' },
      { q: 'Can I run more than one branch?', a: 'Yes. The Growth plan covers up to five outlets, each with its own menu, staff and stock. Larger groups can ask for Enterprise.' },
    ],
    ctaTitle: 'Run tonight’s service on one screen.',
    ctaSub: 'Set up the menu from a photo, print the table codes and take your first order.',
    related: ['the-kada', 'kada-delivery', 'kada-stay'],
    seo: { title: 'Kada Dine: Restaurant POS, QR Ordering and Kitchen Screen', description: 'Restaurant POS with GST billing, QR table ordering, a kitchen screen, stock and reports. From ₹399 a month billed yearly, with zero commission.' },
  },

  // ─────────────────────────── THE KADA ───────────────────────────
  'the-kada': {
    slug: 'the-kada', name: 'The Kada', kind: 'Food delivery, dining and stays',
    title: { pre: 'Dinner, a table or a room,', accent: 'from places near you' },
    subtitle: 'Order from local restaurants and shops, book a table for the weekend, or find a stay for a night or a month. All in one app, made in Kerala.',
    primaryCta: { label: 'Get the Android app', href: STORE_APPS['the-kada'].playStore },
    secondaryCta: { label: 'Read the case study', to: '/work/the-kada' },
    ctaNote: 'Free to download. Live in select cities across Kerala.',
    facts: [
      { value: 'Live map', label: 'Follow your rider to the door' },
      { value: 'UPI, card, cash', label: 'Pay the way you like' },
      { value: 'Tables', label: 'Book ahead, skip the wait' },
      { value: 'Stays', label: 'By the night or by the month' },
    ],
    chapters: [
      {
        eyebrow: 'Order',
        title: 'The places you already like, on your phone',
        body: 'See what is open near you, with menus, prices and offers. Filter for veg, search for one dish, or schedule tomorrow’s lunch before you sleep.',
        points: ['Restaurants, cafés, groceries and more', 'Veg filter, search and saved favourites', 'Order now or for a later time'],
        visual: { alt: 'Ordering in The Kada', phones: [ph('kada/phone-restaurant', 'A restaurant menu in The Kada'), ph('kada/phone-home', 'Restaurants near you on the home screen')] },
      },
      {
        eyebrow: 'Track',
        title: 'No more “where are you?” calls',
        body: 'Watch the order go from accepted to cooking to on the way. Once the rider picks up, follow them on the map and message them if the gate is hard to find.',
        points: ['Live status from the kitchen', 'The rider’s position on the map', 'A code at the door, so it reaches the right person'],
        visual: { alt: 'Order tracking in The Kada', phones: [ph('kada/phone-tracking', 'Live order tracking with the rider on the way')] },
      },
      {
        eyebrow: 'Dine out and stay',
        title: 'Make a plan, not just an order',
        body: 'Pick a date, a time and the number of people, and the table is held for you. Travelling? Find hotels, homestays and monthly rooms, and message the host first.',
        points: ['Table booking with the restaurant’s real slots', 'Hotels, homestays, hostels and long stays', 'All your bookings in one place'],
        visual: { alt: 'Table booking and stays in The Kada', phones: [ph('kada/phone-table', 'Booking a table for two'), ph('kada/phone-stay', 'Stays near you in The Kada')] },
      },
    ],
    steps: {
      title: 'From hungry to eating',
      items: [
        { title: 'Set your address', desc: 'The app shows only the places that deliver to you.' },
        { title: 'Fill the cart', desc: 'Add a note for the kitchen or the rider, and any coupon you have.' },
        { title: 'See the full price', desc: 'Food, delivery and taxes are listed before you pay.' },
        { title: 'Follow it home', desc: 'Track the rider and share the code at the door.' },
      ],
    },
    extras: {
      title: 'Small things that make it easier',
      items: [
        { Icon: Percent, title: 'Offers and coupons', desc: 'Restaurant offers and codes, applied at checkout.' },
        { Icon: Gift, title: 'Referrals and gift cards', desc: 'Invite a friend, or send someone dinner.' },
        { Icon: Search, title: 'Ask in plain words', desc: '“Something spicy under ₹200” is a fine search.' },
        { Icon: MessageSquare, title: 'Rider and host chat', desc: 'Sort out the last hundred metres without sharing numbers.' },
        { Icon: Headphones, title: 'Kada Assist', desc: 'Help with an order at any hour, with our team behind it.' },
        { Icon: CreditCard, title: 'Safe payment', desc: 'Online payments run through Razorpay. Cash works too.' },
      ],
    },
    faqs: [
      { q: 'What is The Kada?', a: 'A local app for food delivery, dining out and stays. Order from restaurants and shops near you with live tracking, book a table, or find a room for a night or a month.' },
      { q: 'Is it available in my area?', a: 'The Kada is live in select cities across Kerala. Open the app and set your address to see who delivers to you.' },
      { q: 'Are there hidden charges?', a: 'No. The bill lists the food, the delivery fee and taxes before you pay.' },
      { q: 'Can I schedule an order?', a: 'Yes. Choose a later date and time at checkout, which helps for office lunches and family events.' },
      { q: 'Is there an iPhone app?', a: 'It is coming soon to the App Store. The Android app is on Google Play now.' },
      { q: 'How does my restaurant join?', a: 'Restaurants join through Kada Dine. Create an account there, or message us and our team will help you get verified and live.' },
    ],
    ctaTitle: 'See what’s open near you.',
    ctaSub: 'Set your address and find out who delivers to your door.',
    related: ['kada-dine', 'kada-stay', 'kada-delivery'],
    seo: { title: 'The Kada: Food Delivery, Table Booking and Stays', description: 'Order from local restaurants with live tracking, book a table or find a stay for a night or a month. One app, live in select Kerala cities.' },
  },

  // ─────────────────────────── KADA STAY ───────────────────────────
  'kada-stay': {
    slug: 'kada-stay', name: 'Kada Stay', kind: 'Property and hostel management',
    title: { pre: 'Rooms, guests and rent,', accent: 'handled from your phone' },
    subtitle: 'Take direct bookings through The Kada, then run the hotel, homestay, hostel or PG from one host app: check-ins, housekeeping, beds and monthly rent.',
    primaryCta: { label: 'List your property', href: 'https://host.thekada.in/register', fallback: { label: 'List your property', href: PARTNER_CHAT.property } },
    secondaryCta: { label: 'Read the case study', to: '/work/kada-stay' },
    ctaNote: 'The first step is a short chat about your property.',
    facts: [
      { value: 'Direct', label: 'Bookings from The Kada app' },
      { value: 'Beds and rent', label: 'A full hostel and PG manager' },
      { value: 'QR service', label: 'Guests ask without an app' },
      { value: 'To your bank', label: 'Payouts after verification' },
    ],
    chapters: [
      {
        eyebrow: 'Front desk',
        title: 'Today’s arrivals, before the first car pulls in',
        body: 'Open the app and see who is coming, who is leaving and which rooms are ready. Add a walk-in at the desk and the room is off sale straight away.',
        points: ['Check-ins, check-outs and guests in house', 'Walk-in bookings in the same calendar', 'Payment confirmed before a room is held'],
        visual: { alt: 'Kada Stay host app', phones: [ph('stay/phone-today', 'Today’s arrivals and departures'), ph('stay/phone-bookings', 'The front desk, with arrivals, guests and departures')] },
      },
      {
        eyebrow: 'Rooms',
        title: 'Which rooms are free, clean or waiting?',
        body: 'Each room carries its own status, so housekeeping knows where to go next and the desk stops guessing. Repairs are logged against the room until they are fixed.',
        points: ['Free, occupied, cleaning and repair at a glance', 'Rates and availability in one place', 'Staff, maintenance and supplies in the same app'],
        visual: { alt: 'Rooms in Kada Stay', phones: [ph('stay/phone-rooms', 'Housekeeping, with each room’s status')] },
      },
      {
        eyebrow: 'Hostels and PGs',
        title: 'Rent day without the register',
        body: 'Keep every bed, resident and notice period in one list. Raise the month’s bills together, see who has paid, and carry unpaid dues into the next month.',
        points: ['Beds by room, with who is moving out', 'One tap to raise rent for everyone', 'Dues carried forward for each resident'],
        visual: { alt: 'Hostel manager in Kada Stay', phones: [ph('stay/phone-rent', 'Monthly rent, collected and due'), ph('stay/phone-residents', 'Residents and their beds')] },
      },
    ],
    steps: {
      title: 'From first chat to first guest',
      items: [
        { title: 'Tell us about the place', desc: 'Rooms or beds, how you take bookings today, and what you want to stop doing.' },
        { title: 'Get verified', desc: 'Share your ownership and bank documents. Payouts depend on this step.' },
        { title: 'Add rooms and rates', desc: 'Upload photos, set prices and block the dates you need.' },
        { title: 'Open for bookings', desc: 'Guests find you in The Kada app, and you greet them from the host app.' },
      ],
    },
    extras: {
      title: 'For the hours between check‑in and check‑out',
      items: [
        { Icon: QrCode, title: 'In-room QR', desc: 'Guests scan to ask for towels, order food or reach the desk. No download.' },
        { Icon: Utensils, title: 'Room service', desc: 'Your own menu, with orders sent to the kitchen and added to the stay.' },
        { Icon: MessageSquare, title: 'Guest messages', desc: 'Chat about a booking before and during the stay.' },
        { Icon: ClipboardList, title: 'Housekeeping', desc: 'A list of rooms to clean that updates as guests leave.' },
        { Icon: Star, title: 'Reviews', desc: 'Collected after checkout, from guests who stayed.' },
        { Icon: BarChart3, title: 'Numbers', desc: 'Occupancy and earnings for the week or the month.' },
      ],
    },
    audiences: {
      title: 'For every kind of stay',
      items: [
        { label: 'Homestays and villas', desc: 'Direct guests, and a calendar you control.' },
        { label: 'Small hotels', desc: 'A front desk without a front-desk computer.' },
        { label: 'Hostels and PGs', desc: 'Beds, residents and rent, month after month.' },
        { label: 'Resorts', desc: 'Room service and requests without the phone calls.' },
      ],
    },
    pricing: {
      title: 'Priced for a homestay or a hotel group',
      subtitle: 'Choose a flat plan, or pay commission only on what you earn through the platform.',
      plans: [
        { name: 'Basic', monthly: 499, annual: 399, yearly: 4788, note: 'A single property taking direct bookings.', features: ['Property listing', 'Booking calendar', 'Guest messaging'] },
        { name: 'Pro', monthly: 999, annual: 799, yearly: 9588, popular: true, note: 'For properties that change prices with the season.', features: ['Everything in Basic', 'Channel sync', 'Dynamic pricing', 'Analytics'] },
        { name: 'Enterprise', monthly: null, annual: null, note: 'Groups running several properties with one team.', features: ['Everything in Pro', 'More than one property', 'A dedicated manager'] },
      ],
      footnote: 'Prices are per property and exclude GST. We confirm the plan with you when your property is verified.',
    },
    faqs: [
      { q: 'What is Kada Stay?', a: 'It is the stays side of The Kada. Guests find and book your property in The Kada app, and you run it from the Kada Stay host app: front desk, rooms, housekeeping, residents and rent.' },
      { q: 'How do I get the host app?', a: 'We share it with each property as it is verified. Message us about your place and we will take it from there. The iPhone app is coming soon to the App Store.' },
      { q: 'Can I run a hostel or PG on it?', a: 'Yes. There is a separate manager for beds, residents, notice periods and monthly rent, with dues carried forward.' },
      { q: 'Do guests need an app to ask for something?', a: 'No. They scan the QR code in the room and the menu, directory and request list open in the browser.' },
      { q: 'How do we get paid?', a: 'Online payments are collected on the platform and paid to your bank account once your documents and account are verified.' },
    ],
    ctaTitle: 'Hand over the room register.',
    ctaSub: 'Tell us about your property and we will show you how it would look in Kada Stay.',
    related: ['the-kada', 'kada-dine', 'kada-ledger'],
    seo: { title: 'Kada Stay: Hotel, Homestay, Hostel and PG Management', description: 'Direct bookings plus a host app for check-ins, rooms, housekeeping, beds and monthly rent. For hotels, homestays, hostels and PGs in Kerala.' },
  },

  // ─────────────────────────── KADA DELIVERY ───────────────────────────
  'kada-delivery': {
    slug: 'kada-delivery', name: 'Kada Delivery', kind: 'Rider app and dispatch',
    title: { pre: 'Good trips, clear pay,', accent: 'on your own hours' },
    subtitle: 'Kada Rider is the app behind every delivery on The Kada. It offers nearby orders, guides you to the door and shows what each trip earned.',
    primaryCta: { label: 'Apply to ride', href: 'https://partner.thekada.in/join', fallback: { label: 'Apply to ride', href: PARTNER_CHAT.rider } },
    secondaryCta: { label: 'See The Kada', to: '/products/the-kada' },
    ctaNote: 'Bike, scooter or bicycle. We share the app once you are approved.',
    facts: [
      { value: 'Your zone', label: 'Offers from where you really are' },
      { value: 'Per trip', label: 'Pay shown for every delivery' },
      { value: 'Your hours', label: 'Go online and offline when you like' },
      { value: 'Door code', label: 'Proof that each order was handed over' },
    ],
    chapters: [
      {
        eyebrow: 'Go online',
        title: 'See the pay and the distance, then decide',
        body: 'When you are online, orders near you come in with the pickup, the drop and the pay. Accept it or let it pass to the next rider.',
        points: ['Offers matched to your zone by GPS', 'A map of where orders are busy', 'Today’s trips and earnings on the first screen'],
        visual: { alt: 'Kada Rider home', phones: [ph('rider/phone-home', 'Rider home screen with today’s earnings')] },
      },
      {
        eyebrow: 'Earnings',
        title: 'Every rupee has a trip next to it',
        body: 'Each delivery adds a line you can open and check. Cash you collected is kept separate from what you earned, so there is no arguing at the end of the week.',
        points: ['Earnings by day, week and month', 'Cash to deposit, always up to date', 'Payouts to your own bank account or UPI ID'],
        visual: { alt: 'Earnings in Kada Rider', phones: [ph('rider/phone-earnings', 'Weekly earnings and payout'), ph('rider/phone-deliveries', 'Past deliveries with the pay for each')] },
      },
      {
        eyebrow: 'Performance',
        title: 'Know how you are doing before anyone tells you',
        body: 'Your ratings, completed trips and on-time record are open to you at all times, along with goals that pay extra when you reach them.',
        points: ['Ratings and completion in one place', 'Bonus goals with clear targets', 'Reminders before a licence or insurance runs out'],
        visual: { alt: 'Performance in Kada Rider', phones: [ph('rider/phone-performance', 'The rider’s performance score')] },
      },
    ],
    steps: {
      title: 'How to start riding',
      items: [
        { title: 'Apply', desc: 'Message us your name, area and vehicle.' },
        { title: 'Send your documents', desc: 'ID and address proof, plus licence, RC, insurance and PUC for a motor vehicle.' },
        { title: 'Get the app', desc: 'Once you are approved we share Kada Rider and help you set your zone.' },
        { title: 'Go online', desc: 'Take your first order when it suits you.' },
      ],
    },
    extras: {
      title: 'Help on the road',
      items: [
        { Icon: Navigation, title: 'Directions', desc: 'One tap opens the route to the pickup, then to the customer.' },
        { Icon: MessageSquare, title: 'Customer chat', desc: 'Ask about the gate or the landmark without sharing your number.' },
        { Icon: ShieldCheck, title: 'SOS', desc: 'An emergency button inside the app while you are out.' },
        { Icon: BadgeCheck, title: 'Code at the door', desc: 'The customer’s code closes the trip, so you are covered.' },
        { Icon: Wallet, title: 'Cash orders', desc: 'What you collected and what you deposited, in one record.' },
        { Icon: LifeBuoy, title: 'Kada Assist', desc: 'Answers about pay, documents and trips, with our team behind it.' },
      ],
    },
    audiences: {
      title: 'Who rides with Kada',
      items: [
        { label: 'Full-time riders', desc: 'Steady trips with pay you can check.' },
        { label: 'Students', desc: 'A few hours after class.' },
        { label: 'Restaurant riders', desc: 'Outlets with their own delivery staff.' },
        { label: 'Fleet partners', desc: 'Operators with riders across a city.' },
      ],
    },
    faqs: [
      { q: 'What is Kada Delivery?', a: 'It is the rider side of The Kada: the Kada Rider app, and the dispatch that decides which rider is offered each order.' },
      { q: 'How do I get paid?', a: 'Each delivery is added to your earnings. You request a payout to your own verified bank account or UPI ID.' },
      { q: 'Can I refuse an order?', a: 'Yes. You see the pickup, the drop and the pay first. If you don’t take it, it is offered to the next rider.' },
      { q: 'Which documents do I need?', a: 'Identity and address proof. For a motor vehicle you also need a driving licence, registration certificate, insurance and PUC.' },
      { q: 'Where do I download the app?', a: 'Kada Rider is shared with approved riders. Apply first, and we will send it to you with help setting it up. The iPhone app is coming soon to the App Store.' },
    ],
    ctaTitle: 'Ride in your own neighbourhood.',
    ctaSub: 'Send us a message with your area and vehicle, and we will tell you what happens next.',
    related: ['the-kada', 'kada-dine', 'kada-stay'],
    seo: { title: 'Kada Delivery: Rider App and Dispatch for The Kada', description: 'Deliver with The Kada on your own hours. Nearby offers, directions, a code at the door and earnings you can check trip by trip.' },
  },
  // ─────────────────────────── PUZLUME ───────────────────────────
  puzlume: {
    slug: 'puzlume', name: 'Puzlume', kind: 'Mobile puzzle game', category: 'GameApplication',
    title: { pre: 'Three cosy puzzles', accent: 'in one small world' },
    subtitle: 'Fit the blocks, sort the colours, merge the numbers. Short levels, friendly animals and no clock ticking down. It plays offline.',
    primaryCta: { label: 'Get it on Google Play', href: STORE_APPS.puzlume.playStore },
    secondaryCta: { label: 'More products', to: '/work#products' },
    ctaNote: 'Free to play on Android.',
    facts: [
      { value: '3 games', label: 'Each with its own path of levels' },
      { value: 'Offline', label: 'Plays without a connection' },
      { value: 'No rush', label: 'No countdown timers in a level' },
      { value: 'Colour-blind mode', label: 'A number on every ball' },
    ],
    chapters: [
      {
        eyebrow: 'Block Puzzle, with Bao the panda',
        title: 'Find the gap, clear the line',
        body: 'Drag three pieces at a time onto a 10 by 10 board. Fill a row or a column and it clears. Collect the gems before you run out of moves.',
        points: ['Goals that change from level to level', 'Bomb, cross blast and refresh for tight spots', 'Clear several lines at once for a combo'],
        visual: { alt: 'Block Puzzle in Puzlume', phones: [ph('puzlume/block-puzzle', 'A Block Puzzle level with two gems to collect')] },
      },
      {
        eyebrow: 'Ball Sort, with Fizz the fox',
        title: 'One tube, one colour',
        body: 'Pour the top ball from tube to tube until every colour has a home. Each level is checked by a solver before it ships, so there is always a way through.',
        points: ['Every level can be solved', 'Undo, hint and an extra tube when you are stuck', 'Three stars for finishing in fewer moves'],
        visual: { alt: 'Ball Sort in Puzlume', phones: [ph('puzlume/ball-sort', 'A Ball Sort level with four full tubes and two empty ones')] },
      },
      {
        eyebrow: 'Number Merge, with Pip the bunny',
        title: 'Two twos make a four, and so on',
        body: 'Tap a group of matching tiles that touch and they merge into a bigger one. Keep going until you build the number the level asks for.',
        points: ['A target tile for every level', 'Hammer, swap and double to rescue a full board', 'Good for two minutes or twenty'],
        visual: { alt: 'Number Merge in Puzlume', phones: [ph('puzlume/number-merge', 'A Number Merge level asking for a 32 tile')] },
      },
      {
        eyebrow: 'Every day',
        title: 'A reason to come back, not a demand',
        body: 'Three small goals each day, a streak chest and a lucky spin that shows its odds. Miss a day and the levels are still where you left them.',
        points: ['Daily goals across all three games', 'The spin’s odds are printed in the game', 'Progress is saved on your phone'],
        visual: { alt: 'Daily goals in Puzlume', phones: [ph('puzlume/daily', 'Daily rewards, chests and missions'), ph('puzlume/map', 'The level map with all three games')] },
      },
    ],
    steps: {
      title: 'How a level works',
      items: [
        { title: 'Pick a game', desc: 'Switch between the three from the map whenever you like.' },
        { title: 'Read the goal', desc: 'Each level shows what to collect, sort or build, and how many moves you have.' },
        { title: 'Finish for stars', desc: 'Fewer moves means more stars, and stars open chests.' },
      ],
    },
    extras: {
      title: 'Made to be easy on you',
      items: [
        { Icon: WifiOff, title: 'Plays offline', desc: 'On a bus, on a flight, or with data switched off.' },
        { Icon: Eye, title: 'Colour-blind mode', desc: 'Numbers on the balls, so colour is never the only clue.' },
        { Icon: Volume2, title: 'Quiet when you need it', desc: 'Sound, music and vibration each have their own switch.' },
      ],
    },
    faqs: [
      { q: 'Is Puzlume free?', a: 'Yes. It is free to download and play from Google Play. There are some ads between levels, and coins, boosters or an ad-free option can be bought in the game.' },
      { q: 'What are lives?', a: 'You have five. Losing a level uses one, and one comes back every 30 minutes.' },
      { q: 'Do I need the internet?', a: 'No. All three games and their levels play offline.' },
      { q: 'Is it on iPhone?', a: 'It is coming soon to the App Store. For now, you can play it on Android.' },
      { q: 'Who made it?', a: 'KadaVerse, the same team that builds the rest of the products on this site. If you have a game or an app in mind, we can build it with you.' },
    ],
    ctaTitle: 'One level before bed.',
    ctaSub: 'Download Puzlume and start with whichever animal you like best.',
    related: ['the-kada', 'sellix', 'kada-ledger'],
    seo: { title: 'Puzlume: Block Puzzle, Ball Sort and Number Merge', description: 'Three cosy puzzle games in one Android app. Block Puzzle, Ball Sort and Number Merge, with short levels, daily goals and full offline play.' },
  },
}
