import { MD3LightTheme } from 'react-native-paper'

// Single source of truth for both Paper and Unistyles
export const palette = {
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

export const paperTheme = {
  colors: {
    ...MD3LightTheme.colors,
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
    surfaceVariant: '#EEEEEE',
    outline: palette.border,
  },
}
