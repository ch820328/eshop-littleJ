"use client"

import { useThemeStore } from "@/lib/store/themeStore"
import { useEffect, useState } from "react"

export default function ThemeProvider({ children }: { children: React.ReactNode }) {
  const theme = useThemeStore((state) => state.theme)
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  useEffect(() => {
    if (!mounted) return

    // Remove all existing theme classes
    const themes = ["theme-pink", "theme-yellow", "theme-blue", "theme-green", "theme-purple"]
    document.body.classList.remove(...themes)
    
    // Add current theme class
    document.body.classList.add(`theme-${theme}`)
  }, [theme, mounted])

  return <>{children}</>
}
