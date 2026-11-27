import { describe, expect, it } from 'vitest'
import { checkCredentials } from './auth'

describe('demo login', () => {
  it('accepts the demo credentials', () => {
    expect(checkCredentials('antonio', '1359')).toBe(true)
  })
  it('ignores username case and surrounding spaces', () => {
    expect(checkCredentials('  Antonio ', '1359')).toBe(true)
  })
  it('rejects a wrong password or username', () => {
    expect(checkCredentials('antonio', '1358')).toBe(false)
    expect(checkCredentials('antonio', ' 1359')).toBe(false)
    expect(checkCredentials('admin', '1359')).toBe(false)
    expect(checkCredentials('', '')).toBe(false)
  })
})
