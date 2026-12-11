import { SCHEMA_VERSION, STORAGE_KEYS } from '../constants/storageKeys'

export const storageService = {
  load(key, fallback = null) {
    try {
      const raw = window.localStorage.getItem(key)
      if (!raw) return fallback
      const parsed = JSON.parse(raw)
      if (!parsed || typeof parsed !== 'object') return fallback
      return parsed
    } catch {
      return fallback
    }
  },

  save(key, data) {
    try {
      window.localStorage.setItem(key, JSON.stringify(data))
      return true
    } catch {
      return false
    }
  },

  loadAppState() {
    const parsed = this.load(STORAGE_KEYS.APP_DATA, null)
    if (!parsed || parsed.version !== SCHEMA_VERSION || !Array.isArray(parsed.boards)) {
      return null
    }
    return parsed
  },

  saveAppState(state) {
    return this.save(STORAGE_KEYS.APP_DATA, {
      version: SCHEMA_VERSION,
      ...state,
    })
  },

  clearAppState() {
    try {
      window.localStorage.removeItem(STORAGE_KEYS.APP_DATA)
    } catch {
      // Ignore storage errors
    }
  },
}
