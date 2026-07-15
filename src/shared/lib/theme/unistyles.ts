import { StyleSheet } from 'react-native-unistyles'
import { lightPalette, darkPalette } from './colors'

const spacing = { xs: 4, sm: 8, md: 16, lg: 24, xl: 32 }
const radius = { sm: 6, md: 12, lg: 20, full: 9999 }

const lightTheme = { colors: lightPalette, spacing, radius }
const darkTheme = { colors: darkPalette, spacing, radius }

export type AppTheme = typeof lightTheme

declare module 'react-native-unistyles' {
  export interface UnistylesThemes {
    light: AppTheme
    dark: AppTheme
  }
}

StyleSheet.configure({
  themes: { light: lightTheme, dark: darkTheme },
  settings: { adaptiveThemes: true },
})
