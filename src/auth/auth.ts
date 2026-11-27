/**
 * Demo login (client-side only).
 * NOTE: this is not real security - the app has no backend, so the credentials are part of
 * the JS bundle. It only keeps casual visitors out of the demo.
 */

export const DEMO_USERNAME = 'antonio'
export const DEMO_PASSWORD = '1359'

const SESSION_KEY = 'uprent-auth'

/** Username is case-insensitive and trimmed; password must match exactly. */
export function checkCredentials(username: string, password: string): boolean {
  return username.trim().toLowerCase() === DEMO_USERNAME && password === DEMO_PASSWORD
}

/** Logged in for this browser tab (sessionStorage). */
export function isLoggedIn(): boolean {
  try {
    return sessionStorage.getItem(SESSION_KEY) === '1'
  } catch {
    return false
  }
}

export function saveLogin(): void {
  try {
    sessionStorage.setItem(SESSION_KEY, '1')
  } catch {
    // storage unavailable: login lasts until reload
  }
}

export function clearLogin(): void {
  try {
    sessionStorage.removeItem(SESSION_KEY)
  } catch {
    // storage unavailable
  }
}
