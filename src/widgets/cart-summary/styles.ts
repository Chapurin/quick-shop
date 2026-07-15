import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: theme.colors.surface,
    padding: theme.spacing.md,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
    gap: theme.spacing.xs,
  },
  info: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  count: { color: theme.colors.textSecondary },
  total: { fontWeight: '700', color: theme.colors.text },
  minimum: { color: theme.colors.warning, textAlign: 'center' },
  btn: { borderRadius: theme.radius.md },
}))
