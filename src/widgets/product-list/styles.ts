import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { paddingVertical: theme.spacing.sm, paddingBottom: 80 },
  emptyText: { color: theme.colors.textSecondary },
  snackbar: { backgroundColor: theme.colors.warning },
}))
