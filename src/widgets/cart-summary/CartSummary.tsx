import React from 'react'
import { View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { useCartStore } from '@entities/cart'
import { MIN_ORDER_AMOUNT } from '@entities/order'
import { useRouter } from 'expo-router'
import { styles } from './styles'

function getItemsSuffix(itemCount: number) {
  const mod100 = itemCount % 100
  const mod10 = itemCount % 10
  if (mod100 >= 11 && mod100 <= 14) return 'ов'
  if (mod10 === 1) return ''
  if (mod10 >= 2 && mod10 <= 4) return 'а'
  return 'ов'
}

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
          {itemCount} товар{getItemsSuffix(itemCount)}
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
        onPress={() => router.push('/cart/checkout')}
        style={styles.btn}
      >
        Оформить заказ
      </Button>
    </View>
  )
}
