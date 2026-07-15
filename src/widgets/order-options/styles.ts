import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  container: { gap: theme.spacing.xs },
  title: { fontWeight: '700', marginBottom: theme.spacing.xs, color: theme.colors.text },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing.xs, gap: theme.spacing.sm },
  labelGroup: { flex: 1 },
  description: { color: theme.colors.textSecondary },
}))
