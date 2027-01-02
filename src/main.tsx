// Self-hosted fonts (Latin only, the weights the site uses), so no request to Google Fonts blocks the first paint.
import '@fontsource/sora/latin-400.css'
import '@fontsource/sora/latin-500.css'
import '@fontsource/sora/latin-600.css'
import '@fontsource/sora/latin-700.css'
import '@fontsource/caveat/latin-700.css'
import '@fontsource/jetbrains-mono/latin-400.css'
import '@fontsource/jetbrains-mono/latin-500.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { reloadOnceForNewVersion } from './components/RouteErrorBoundary'

// A stale tab after a deploy can't fetch its old files: reload once to get the new site.
window.addEventListener('vite:preloadError', (e) => { e.preventDefault(); reloadOnceForNewVersion(); })

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
