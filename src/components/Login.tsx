import { useState, type FormEvent } from 'react'
import { checkCredentials, saveLogin } from '../auth/auth'
import { tr } from '../i18n'

export function Login({ onLogin }: { onLogin: () => void }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  const submit = (e: FormEvent) => {
    e.preventDefault()
    if (checkCredentials(username, password)) {
      saveLogin()
      onLogin()
    } else {
      setError(true)
      setPassword('')
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={submit} noValidate>
        <div className="login-brand">
          <img className="brand-logo" src="/uprent-logo.png" alt="Up Rent" />
          <span className="brand-sub">Smart Logistics Planner</span>
        </div>
        <h1 className="login-title">{tr('login.title')}</h1>
        <label className="login-field">
          <span>{tr('login.username')}</span>
          <input
            type="text"
            name="username"
            autoComplete="username"
            autoCapitalize="none"
            autoFocus
            value={username}
            onChange={(e) => {
              setUsername(e.target.value)
              setError(false)
            }}
          />
        </label>
        <label className="login-field">
          <span>{tr('login.password')}</span>
          <input
            type="password"
            name="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => {
              setPassword(e.target.value)
              setError(false)
            }}
          />
        </label>
        {error && (
          <p className="login-error" role="alert">
            {tr('login.error')}
          </p>
        )}
        <button type="submit" className="login-submit" disabled={!username || !password}>
          {tr('login.submit')}
        </button>
      </form>
    </div>
  )
}
