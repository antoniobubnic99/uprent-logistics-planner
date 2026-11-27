import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { isLoggedIn } from './auth/auth'
import { Login } from './components/Login'
import { initialLang, setLang } from './i18n'

// CHANGED: the app is shown only after the demo login.
function Root() {
  const [loggedIn, setLoggedIn] = useState(isLoggedIn)
  if (loggedIn) return <App />
  setLang(initialLang())
  return <Login onLogin={() => setLoggedIn(true)} />
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Root />
  </StrictMode>,
)
