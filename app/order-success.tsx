import React from 'react'
import { View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { useLocalSearchParams, useRouter } from 'expo-router'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useUnistyles } from 'react-native-unistyles'

export default function OrderSuccessScreen() {
  const { theme } = useUnistyles()
  const router = useRouter()
  const { orderId } = useLocalSearchParams<{ orderId: string }>()

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="check-circle" size={80} color={theme.colors.success} />
      <Text variant="headlineMedium" style={styles.title}>
        Заказ оформлен!
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Номер заказа: {orderId}
      </Text>
      <Text variant="bodyMedium" style={styles.description}>
        Мы свяжемся с вами для уточнения деталей доставки.
      </Text>
      <Button
        mode="contained"
        style={styles.btn}
        onPress={() => router.dismissAll()}
      >
        Вернуться в каталог
      </Button>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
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
