import React from 'react'
import { View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { useCartStore } from '@entities/cart'
import { MIN_ORDER_AMOUNT } from '@shared/types'
import { useRouter } from 'expo-router'

export function CartSummary() {
  const router = useRouter()
  const total = useCartStore((s) => s.total())
  const itemCount = useCartStore((s) => s.itemCount())

  if (itemCount === 0) return null

  const canOrder = total >= MIN_ORDER_AMOUNT

  return (
    <View style={styles.container}>
      <View style={styles.info}>
        <Text variant="bodyMedium" style={styles.count}>
          {itemCount} товар{itemCount === 1 ? '' : itemCount < 5 ? 'а' : 'ов'}
        </Text>
        <Text variant="titleMedium" style={styles.total}>
          {total}₽
        </Text>
      </View>
      {!canOrder && (
        <Text variant="bodySmall" style={styles.minimum}>
          Минимальный заказ {MIN_ORDER_AMOUNT}₽ (ещё {MIN_ORDER_AMOUNT - total}₽)
        </Text>
      )}
      <Button
        mode="contained"
        disabled={!canOrder}
        onPress={() => router.push('/order')}
        style={styles.btn}
      >
        Оформить заказ
      </Button>
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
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
