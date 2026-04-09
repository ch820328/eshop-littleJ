import { create } from 'zustand'
import { persist } from 'zustand/middleware'

export type ThemeType = 'yellow' | 'pink' | 'blue' | 'green' | 'purple'

interface ThemeState {
  theme: ThemeType
  setTheme: (theme: ThemeType) => void
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      theme: 'yellow',
      setTheme: (theme) => set({ theme }),
    }),
    {
      name: 'little-j-theme',
    }
  )
)
