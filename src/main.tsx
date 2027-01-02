import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import './motion.css'
import './touch.css'
import './home.css'
import App from './App.tsx'
import { captureAttribution } from './lib/attribution'

captureAttribution()

const root = document.getElementById('root')!
const app = <StrictMode><App /></StrictMode>

// Lock zoom gestures on mobile touch devices
if (typeof window !== 'undefined' && typeof document !== 'undefined') {
  document.addEventListener('gesturestart', (e) => e.preventDefault(), { passive: false })
  document.addEventListener('gesturechange', (e) => e.preventDefault(), { passive: false })
  document.addEventListener('gestureend', (e) => e.preventDefault(), { passive: false })
}

// The host sends the home page for addresses that have no page of their own. Taking that
// markup over for another route would clash, so those start from an empty page.
const path = window.location.pathname.replace(/\/+$/, '') || '/'
if (root.hasChildNodes() && root.dataset.path === path) hydrateRoot(root, app)
else {
  root.textContent = ''
  createRoot(root).render(app)
}
