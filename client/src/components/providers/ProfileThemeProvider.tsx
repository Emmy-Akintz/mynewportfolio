'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from 'react'
import {
  getThemeVars,
  type ColorMode,
  type ProfileId,
  PROFILES,
} from '@/lib/themes'

type ProfileThemeContextValue = {
  unlocked: boolean
  activeProfile: ProfileId
  mode: ColorMode
  unlock: (profile: ProfileId) => void
  setProfile: (profile: ProfileId) => void
  toggleMode: () => void
}

const ProfileThemeContext = createContext<ProfileThemeContextValue | null>(null)

const STORAGE_PROFILE = 'emmy-active-profile'
const STORAGE_UNLOCKED = 'emmy-unlocked'
const STORAGE_MODE = 'emmy-color-mode'
const THEME_EVENT = 'emmy-theme-change'

function isProfile(value: string | null): value is ProfileId {
  return !!value && (PROFILES as string[]).includes(value)
}

function readUnlocked() {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(STORAGE_UNLOCKED) === '1' && isProfile(localStorage.getItem(STORAGE_PROFILE))
}

function readProfile(): ProfileId {
  if (typeof window === 'undefined') return 'software'
  const saved = localStorage.getItem(STORAGE_PROFILE)
  return isProfile(saved) ? saved : 'software'
}

function readMode(): ColorMode {
  if (typeof window === 'undefined') return 'dark'
  const saved = localStorage.getItem(STORAGE_MODE)
  if (saved === 'light' || saved === 'dark') return saved
  return window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark'
}

function subscribeTheme(onChange: () => void) {
  window.addEventListener(THEME_EVENT, onChange)
  window.addEventListener('storage', onChange)
  return () => {
    window.removeEventListener(THEME_EVENT, onChange)
    window.removeEventListener('storage', onChange)
  }
}

function notifyTheme() {
  window.dispatchEvent(new Event(THEME_EVENT))
}

export function ProfileThemeProvider({ children }: { children: ReactNode }) {
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  )

  const storedUnlocked = useSyncExternalStore(subscribeTheme, readUnlocked, () => false)
  const storedProfile = useSyncExternalStore(subscribeTheme, readProfile, () => 'software' as ProfileId)
  const storedMode = useSyncExternalStore(subscribeTheme, readMode, () => 'dark' as ColorMode)

  // Local overrides after user actions in this session (before storage notify settles)
  const [override, setOverride] = useState<{
    unlocked?: boolean
    profile?: ProfileId
    mode?: ColorMode
  } | null>(null)

  const unlocked = override?.unlocked ?? storedUnlocked
  const activeProfile = override?.profile ?? storedProfile
  const mode = override?.mode ?? storedMode

  useEffect(() => {
    if (!hydrated) return
    const vars = getThemeVars(activeProfile, mode)
    const root = document.documentElement
    root.dataset.profile = activeProfile
    root.dataset.mode = mode
    Object.entries(vars).forEach(([key, value]) => {
      root.style.setProperty(key, value)
    })
  }, [activeProfile, mode, hydrated])

  const unlock = useCallback((profile: ProfileId) => {
    localStorage.setItem(STORAGE_UNLOCKED, '1')
    localStorage.setItem(STORAGE_PROFILE, profile)
    setOverride({ unlocked: true, profile })
    notifyTheme()
  }, [])

  const setProfile = useCallback((profile: ProfileId) => {
    localStorage.setItem(STORAGE_UNLOCKED, '1')
    localStorage.setItem(STORAGE_PROFILE, profile)
    setOverride((prev) => ({ ...prev, unlocked: true, profile }))
    notifyTheme()
  }, [])

  const toggleMode = useCallback(() => {
    const next: ColorMode = (override?.mode ?? readMode()) === 'dark' ? 'light' : 'dark'
    localStorage.setItem(STORAGE_MODE, next)
    setOverride((prev) => ({ ...prev, mode: next }))
    notifyTheme()
  }, [override?.mode])

  const value = useMemo(
    () => ({ unlocked, activeProfile, mode, unlock, setProfile, toggleMode }),
    [unlocked, activeProfile, mode, unlock, setProfile, toggleMode],
  )

  return (
    <ProfileThemeContext.Provider value={value}>{children}</ProfileThemeContext.Provider>
  )
}

export function useProfileTheme() {
  const ctx = useContext(ProfileThemeContext)
  if (!ctx) throw new Error('useProfileTheme must be used within ProfileThemeProvider')
  return ctx
}
