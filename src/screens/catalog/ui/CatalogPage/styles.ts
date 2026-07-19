import { StyleSheet } from 'react-native-unistyles'

export const styles = StyleSheet.create((theme) => ({
  container: { flex: 1, backgroundColor: theme.colors.background },
  search: { marginHorizontal: theme.spacing.md, marginTop: theme.spacing.sm },
}))
