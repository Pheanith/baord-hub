import { create } from 'zustand'
import { STORAGE_KEYS } from '../constants/storageKeys'
import { storageService } from '../services/storageService'

export const THEME_OPTIONS = [
  {
    id: 'cozy-nude',
    name: 'Cozy Nude',
    description: 'Warm cream, nude beige, blush pink & sky blue.',
    swatches: ['#F7F1EA', '#E8CFC4', '#F4C6D0', '#B9DDF2'],
  },
  {
    id: 'blush-pink',
    name: 'Blush Pink',
    description: 'Soft rose cream with delicate petal accents.',
    swatches: ['#FDF4F6', '#F8E1E5', '#F4C6D0', '#E8CFC4'],
  },
  {
    id: 'sky-blue',
    name: 'Sky Blue',
    description: 'Airy baby blue & crisp cloud white.',
    swatches: ['#F2F7FB', '#DCECF7', '#B9DDF2', '#F4C6D0'],
  },
  {
    id: 'sage-garden',
    name: 'Sage Garden',
    description: 'Botanical soft green & warm oatmeal beige.',
    swatches: ['#F3F5EE', '#D7E5D4', '#E8CFC4', '#B9DDF2'],
  },
]

const applyThemeToDom = (theme, mode) => {
  if (typeof document === 'undefined') return
  document.documentElement.setAttribute('data-theme', theme)
  document.documentElement.setAttribute('data-mode', mode)
}

const savedTheme = storageService.load(STORAGE_KEYS.THEME, {
  theme: 'cozy-nude',
  mode: 'light',
})

const initialTheme = savedTheme?.theme || 'cozy-nude'
const initialMode = savedTheme?.mode || 'light'
applyThemeToDom(initialTheme, initialMode)

export const useThemeStore = create((set, get) => ({
  theme: initialTheme,
  mode: initialMode,

  setTheme: (theme) => {
    const { mode } = get()
    applyThemeToDom(theme, mode)
    storageService.save(STORAGE_KEYS.THEME, { theme, mode })
    set({ theme })
  },

  setMode: (mode) => {
    const { theme } = get()
    applyThemeToDom(theme, mode)
    storageService.save(STORAGE_KEYS.THEME, { theme, mode })
    set({ mode })
  },

  toggleMode: () => {
    const { theme, mode } = get()
    const nextMode = mode === 'light' ? 'dark' : 'light'
    applyThemeToDom(theme, nextMode)
    storageService.save(STORAGE_KEYS.THEME, { theme, mode: nextMode })
    set({ mode: nextMode })
  },
}))
