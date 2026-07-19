import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { useRouter } from 'expo-router'
import { useCartStore, CartLineItem } from '@entities/cart'
import { styles } from './styles'

export function CartList() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const incrementItem = useCartStore((s) => s.incrementItem)
  const decrementItem = useCartStore((s) => s.decrementItem)
  const removeItem = useCartStore((s) => s.removeItem)

  const goToCatalog = useCallback(() => router.navigate('/'), [router])

  if (items.length === 0) {
    return (
      <View style={styles.empty}>
        <Text variant="titleMedium" style={styles.emptyTitle}>
          Ваша корзина пуста
        </Text>
        <Text variant="bodyMedium" style={styles.emptyDescription}>
          Добавьте товары из каталога, чтобы оформить заказ
        </Text>
        <Button mode="contained" onPress={goToCatalog} style={styles.emptyBtn}>
          Перейти в каталог
        </Button>
      </View>
    )
  }

  return (
    <ScrollView contentContainerStyle={styles.list}>
      {items.map((item) => (
        <CartLineItem
          key={item.product.id}
          item={item}
          onIncrement={() => incrementItem(item.product.id)}
          onDecrement={() => decrementItem(item.product.id)}
          onRemove={() => removeItem(item.product.id)}
        />
      ))}
    </ScrollView>
  )
}
