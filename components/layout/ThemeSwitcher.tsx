"use client"

import { useThemeStore, ThemeType } from "@/lib/store/themeStore"
import { motion, AnimatePresence } from "framer-motion"
import { Palette, Check } from "lucide-react"
import { useState, useEffect } from "react"
import { cn } from "@/lib/utils"

const themes: { name: ThemeType; label: string; color: string }[] = [
  { name: 'yellow', label: 'Sunny Yellow', color: '#fbbf24' },
  { name: 'pink', label: 'Sweet Pink', color: '#f472b6' },
  { name: 'blue', label: 'Baby Blue', color: '#60a5fa' },
  { name: 'green', label: 'Fresh Green', color: '#34d399' },
  { name: 'purple', label: 'Magic Purple', color: '#a78bfa' },
]

export default function ThemeSwitcher() {
  const { theme, setTheme } = useThemeStore()
  const [isOpen, setIsOpen] = useState(false)
  const [mounted, setMounted] = useState(false)

  // Avoid hydration mismatch
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return (
    <div className="w-12 h-12 bg-amber-50 rounded-full animate-pulse" />
  )

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "p-3 rounded-full transition-all duration-500 flex items-center justify-center hover:scale-110 active:scale-95",
          isOpen ? "bg-amber-950 text-white rotate-90" : "bg-amber-50 text-amber-900/60"
        )}
        title="Switch Theme"
      >
        <Palette className="w-7 h-7" />
      </button>

      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 z-[-1]"
            />
            
            {/* Menu */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 10, x: -20 }}
              animate={{ opacity: 1, scale: 1, y: 0, x: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 10, x: -20 }}
              className="absolute top-20 right-0 p-4 rounded-[2.5rem] bg-white/90 backdrop-blur-2xl border border-amber-100 shadow-2xl shadow-amber-900/10 min-w-[220px] space-y-2"
            >
              <p className="text-[10px] font-black uppercase tracking-[0.2em] text-amber-900/30 px-4 pt-2 pb-1">
                Choose Aesthetic
              </p>
              <div className="grid gap-2">
                {themes.map((t) => (
                  <button
                    key={t.name}
                    onClick={() => {
                      setTheme(t.name)
                      setIsOpen(false)
                    }}
                    className={cn(
                      "flex items-center justify-between w-full p-4 rounded-[1.5rem] transition-all group",
                      theme === t.name 
                        ? "bg-amber-950 text-white" 
                        : "hover:bg-amber-50 text-amber-950"
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div 
                        className="w-6 h-6 rounded-full shadow-sm border-2 border-white" 
                        style={{ backgroundColor: t.color }}
                      />
                      <span className="font-black text-sm uppercase tracking-wider">{t.label}</span>
                    </div>
                    {theme === t.name && (
                      <motion.div layoutId="check">
                        <Check className="w-4 h-4" />
                      </motion.div>
                    )}
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}
