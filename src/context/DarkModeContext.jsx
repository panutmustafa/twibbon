import { createContext, useContext, useState, useCallback, useEffect } from 'react'

const DarkModeContext = createContext()

function applyDarkClass(isDark) {
  if (isDark) {
    document.documentElement.classList.add('dark')
  } else {
    document.documentElement.classList.remove('dark')
  }
}

export function DarkModeProvider({ children }) {
  const [dark, setDark] = useState(() => {
    const saved = localStorage.getItem('twibbon-dark-mode')
    const isDark = saved !== null ? JSON.parse(saved) : window.matchMedia('(prefers-color-scheme: dark)').matches
    applyDarkClass(isDark)
    return isDark
  })

  useEffect(() => {
    localStorage.setItem('twibbon-dark-mode', JSON.stringify(dark))
  }, [dark])

  const toggleDark = useCallback(() => {
    setDark(prev => {
      const next = !prev
      applyDarkClass(next)
      return next
    })
  }, [])

  return (
    <DarkModeContext.Provider value={{ dark, toggleDark }}>
      {children}
    </DarkModeContext.Provider>
  )
}

export function useDarkMode() {
  const ctx = useContext(DarkModeContext)
  if (!ctx) throw new Error('useDarkMode must be used within DarkModeProvider')
  return ctx
}
