import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.md,
  },
  title: { fontWeight: '700', color: theme.colors.text },
  description: { color: theme.colors.textSecondary, textAlign: 'center', maxWidth: 280 },
}))
