import { tokens } from './tokens'

export type ThemeName = 'light' | 'dark'

export function applyTheme(theme: ThemeName) {
  const root = document.documentElement
  root.classList.toggle('dark', theme === 'dark')

  const setVars = (t: typeof tokens.light | typeof tokens.dark) => {
    root.style.setProperty('--bg', t.bg)
    root.style.setProperty('--fg', t.fg)
    root.style.setProperty('--card', t.card)
    root.style.setProperty('--muted', t.muted)
    root.style.setProperty('--primary', t.primary)
    root.style.setProperty('--primary-foreground', t.primaryForeground)
    root.style.setProperty('--border', t.border)
    root.style.setProperty('--radius-xl', tokens.radius.xl)
    root.style.setProperty('--radius-2xl', tokens.radius['2xl'])
    root.style.setProperty('--shadow-soft', tokens.shadow.soft)
  }
  setVars(theme === 'dark' ? tokens.dark : tokens.light)
  localStorage.setItem('theme', theme)
}

export function initTheme() {
  const saved = (localStorage.getItem('theme') as ThemeName) || (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light')
  applyTheme(saved)
  return saved
}
