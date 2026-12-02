'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  getThemeVars,
  type ColorMode,
  type ProfileId,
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

export function ProfileThemeProvider({ children }: { children: ReactNode }) {
  const [unlocked, setUnlocked] = useState(false)
  const [activeProfile, setActiveProfile] = useState<ProfileId>('software')
  const [mode, setMode] = useState<ColorMode>('dark')
  const [hydrated, setHydrated] = useState(false)

  useEffect(() => {
    const savedUnlocked = localStorage.getItem(STORAGE_UNLOCKED) === '1'
    const savedProfile = localStorage.getItem(STORAGE_PROFILE) as ProfileId | null
    const savedMode = localStorage.getItem(STORAGE_MODE) as ColorMode | null

    if (savedUnlocked && savedProfile) {
      setUnlocked(true)
      setActiveProfile(savedProfile)
    }
    if (savedMode === 'light' || savedMode === 'dark') {
      setMode(savedMode)
    } else if (window.matchMedia('(prefers-color-scheme: light)').matches) {
      setMode('light')
    }
    setHydrated(true)
  }, [])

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
    setUnlocked(true)
    setActiveProfile(profile)
    localStorage.setItem(STORAGE_UNLOCKED, '1')
    localStorage.setItem(STORAGE_PROFILE, profile)
  }, [])

  const setProfile = useCallback((profile: ProfileId) => {
    setActiveProfile(profile)
    setUnlocked(true)
    localStorage.setItem(STORAGE_UNLOCKED, '1')
    localStorage.setItem(STORAGE_PROFILE, profile)
  }, [])

  const toggleMode = useCallback(() => {
    setMode((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark'
      localStorage.setItem(STORAGE_MODE, next)
      return next
    })
  }, [])

  const value = useMemo(
    () => ({ unlocked, activeProfile, mode, unlock, setProfile, toggleMode }),
    [unlocked, activeProfile, mode, unlock, setProfile, toggleMode]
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
