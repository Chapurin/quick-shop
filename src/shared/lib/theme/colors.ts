import { MD3DarkTheme, MD3LightTheme } from 'react-native-paper'

// Single source of truth for both Paper and Unistyles
export const lightPalette = {
  primary: '#4CAF50',
  primaryDark: '#388E3C',
  primaryLight: '#C8E6C9',
  secondary: '#FF7043',
  background: '#F5F5F5',
  surface: '#FFFFFF',
  error: '#D32F2F',
  warning: '#F57C00',
  success: '#388E3C',
  text: '#212121',
  textSecondary: '#757575',
  border: '#E0E0E0',
  disabled: '#BDBDBD',
  badge: '#FF5252',
}

export const darkPalette = {
  primary: '#66BB6A',
  primaryDark: '#43A047',
  primaryLight: '#2E7D32',
  secondary: '#FF8A65',
  background: '#121212',
  surface: '#1E1E1E',
  error: '#EF5350',
  warning: '#FFA726',
  success: '#66BB6A',
  text: '#EEEEEE',
  textSecondary: '#AAAAAA',
  border: '#333333',
  disabled: '#555555',
  badge: '#FF5252',
}

function toPaperTheme(base: typeof MD3LightTheme, palette: typeof lightPalette) {
  return {
    ...base,
    colors: {
      ...base.colors,
      primary: palette.primary,
      secondary: palette.secondary,
      background: palette.background,
      surface: palette.surface,
      error: palette.error,
      onPrimary: '#FFFFFF',
      onSecondary: '#FFFFFF',
      onBackground: palette.text,
      onSurface: palette.text,
      onError: '#FFFFFF',
      outline: palette.border,
    },
  }
}

export const paperLightTheme = toPaperTheme(MD3LightTheme, lightPalette)
export const paperDarkTheme = toPaperTheme(MD3DarkTheme, darkPalette)
