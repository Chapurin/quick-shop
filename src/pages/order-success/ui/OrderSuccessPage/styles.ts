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
  title: { fontWeight: '700', color: theme.colors.text, textAlign: 'center' },
  subtitle: { color: theme.colors.textSecondary, textAlign: 'center' },
  description: { color: theme.colors.textSecondary, textAlign: 'center', maxWidth: 280 },
  btn: { marginTop: theme.spacing.md, borderRadius: theme.radius.md, minWidth: 200 },
}))
