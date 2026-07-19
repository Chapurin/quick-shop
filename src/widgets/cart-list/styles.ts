import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  list: { paddingVertical: theme.spacing.sm, paddingBottom: 140 },
  empty: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: theme.spacing.xl,
    gap: theme.spacing.sm,
  },
  emptyTitle: { color: theme.colors.text, fontWeight: '700' },
  emptyDescription: { color: theme.colors.textSecondary, textAlign: 'center' },
  emptyBtn: { marginTop: theme.spacing.md, borderRadius: theme.radius.md },
}))
