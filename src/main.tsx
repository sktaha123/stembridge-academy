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
