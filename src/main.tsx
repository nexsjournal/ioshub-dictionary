import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './i18n'
import './styles/index.css'
import './styles/platforms.css'
import './styles/android-preview.css'
import './styles/harmony-preview.css'
import './demos/anim.css'
import { App } from './App'
import { LocaleProvider } from './lib/useLocale'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <LocaleProvider>
        <App />
      </LocaleProvider>
    </BrowserRouter>
  </StrictMode>,
)
