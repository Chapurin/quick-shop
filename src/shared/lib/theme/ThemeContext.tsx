import React, { createContext, useContext } from 'react'
import { palette } from './colors'

const theme = {
  colors: palette,
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 12, lg: 20, full: 9999 },
}

export type AppTheme = typeof theme

const ThemeContext = createContext<AppTheme>(theme)

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>
}

export function useAppTheme(): AppTheme {
  return useContext(ThemeContext)
}
