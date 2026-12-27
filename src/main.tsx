import { lazy, StrictMode, Suspense } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

const Admin = lazy(() => import('./admin/Admin'))
const inAdmin = /^\/admin\/?$/.test(location.pathname)
createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Suspense fallback={<p className="p-8 text-center">Abriendo el taller…</p>}>
      {inAdmin ? <Admin /> : <App />}
    </Suspense>
  </StrictMode>,
)
