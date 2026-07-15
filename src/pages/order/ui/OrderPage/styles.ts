import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  scroll: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 100, gap: theme.spacing.sm },
  sectionTitle: { fontWeight: '700', marginBottom: theme.spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  itemName: { flex: 1, color: theme.colors.text },
  itemQty: { color: theme.colors.textSecondary, minWidth: 30, textAlign: 'right' },
  itemTotal: { fontWeight: '600', minWidth: 70, textAlign: 'right' },
  divider: { marginVertical: theme.spacing.sm },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalAmount: { fontWeight: '700', color: theme.colors.primary },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  submitBtn: { borderRadius: theme.radius.md },
  submitBtnContent: { paddingVertical: theme.spacing.xs },
}))
