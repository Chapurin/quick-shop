import { StyleSheet } from 'react-native-unistyles'
import { palette } from './colors'

const lightTheme = {
  colors: palette,
  spacing: { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 },
  radius: { sm: 6, md: 12, lg: 20, full: 9999 },
}

export type AppTheme = typeof lightTheme

declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: AppTheme
  }
}

StyleSheet.configure({
  themes: { light: lightTheme },
  settings: { initialTheme: 'light' },
})
