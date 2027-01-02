import type { ReactNode } from 'react'
import { live } from '../../data/liveLinks'
import { STORE_APPS } from '../../data/storeLinks'

type Theme = 'dark' | 'light'

const APPLE = 'M16.365 1.43c0 1.14-.493 2.27-1.177 3.08-.744.9-1.99 1.57-2.987 1.57-.12 0-.23-.02-.3-.03-.01-.06-.04-.22-.04-.39 0-1.15.572-2.27 1.206-2.98.804-.94 2.142-1.64 3.248-1.68.03.13.05.28.05.43zm4.565 15.71c-.03.07-.463 1.58-1.518 3.12-.945 1.34-1.94 2.71-3.43 2.71-1.517 0-1.9-.88-3.63-.88-1.698 0-2.302.91-3.67.91-1.377 0-2.332-1.26-3.428-2.8-1.287-1.82-2.323-4.63-2.323-7.28 0-4.28 2.797-6.55 5.552-6.55 1.448 0 2.675.95 3.6.95.865 0 2.222-1.01 3.902-1.01.613 0 2.886.06 4.374 2.19-.13.09-2.383 1.37-2.383 4.19 0 3.26 2.854 4.42 2.955 4.45z'

function Badge({ href, theme, icon, top, store, label }: { href?: string; theme: Theme; icon: ReactNode; top: string; store: string; label: string }) {
  const skin = theme === 'dark' ? 'border-[var(--kv-ink)] bg-[var(--kv-ink)] text-white' : 'border-white bg-white text-[var(--kv-ink)]'
  const cls = `inline-flex h-[48px] w-[min(8.625rem,calc(50vw-1.5rem))] items-center gap-2 rounded-[10px] border px-2.5 text-left sm:h-[50px] sm:w-[9.75rem] sm:gap-2.5 sm:px-3.5 ${skin}`
  const body = (
    <>
      {icon}
      <span className="min-w-0">
        <span className={`block whitespace-nowrap text-[0.6875rem] font-medium leading-none ${theme === 'dark' ? 'text-white/80' : 'text-slate-600'}`}>{top}</span>
        <span className="mt-1 block whitespace-nowrap text-[0.9375rem] font-semibold sm:text-[1.0625rem] leading-none tracking-[-0.01em]">{store}</span>
      </span>
    </>
  )
  return href
    ? <a href={href} target="_blank" rel="noopener noreferrer" aria-label={label} className={`${cls} transition-transform hover:-translate-y-0.5`}>{body}</a>
    : <span className={cls}>{body}</span>
}

/**
 * App Store and Google Play badges for one of our apps (a slug in data/storeLinks).
 * Every app gets an App Store badge, which reads "Coming soon" and isn't a link until
 * its listing is up. Google Play shows only for apps that are on it.
 * Use theme "light" on dark backgrounds.
 */
export default function AppDownload({ app, theme = 'dark', className = '' }: { app: string; theme?: Theme; className?: string }) {
  const item = STORE_APPS[app]
  if (!item) return null
  const appStore = live(item.appStore)
  const playStore = live(item.playStore)
  return (
    <div className={`flex flex-wrap gap-2 sm:gap-3 ${className}`}>
      {playStore && (
        <Badge
          href={playStore}
          theme={theme}
          top="Get it on"
          store="Google Play"
          label={`Get ${item.name} on Google Play`}
          icon={(
            <svg width={22} height={22} viewBox="0 0 24 24" aria-hidden="true" className="shrink-0">
              <path d="M3.6 2.3c-.25.26-.4.66-.4 1.18v17.04c0 .52.15.92.4 1.18l.06.06L13.2 12.2v-.22L3.66 2.24l-.06.06z" fill="#4285F4" />
              <path d="M16.5 15.5l-3.3-3.3v-.22l3.3-3.3.08.04 3.9 2.22c1.12.63 1.12 1.67 0 2.3l-3.9 2.22-.08.04z" fill="#FBBC04" />
              <path d="M16.58 15.46L13.2 12.09 3.6 21.7c.37.39.98.44 1.67.05l11.31-6.3" fill="#EA4335" />
              <path d="M16.58 8.72L5.27 2.42c-.69-.39-1.3-.34-1.67.05l9.6 9.6 3.38-3.35z" fill="#34A853" />
            </svg>
          )}
        />
      )}
      <Badge
        href={appStore}
        theme={theme}
        top={appStore ? 'Download on the' : 'Coming soon on'}
        store="App Store"
        label={`Download ${item.name} on the App Store`}
        icon={<svg width={24} height={24} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className="shrink-0"><path d={APPLE} /></svg>}
      />
    </div>
  )
}
