import React, { useCallback } from 'react'
import { ScrollView, View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { useRouter } from 'expo-router'
import { useCartStore, CartLineItem } from '@entities/cart'
import type { CartItem } from '@entities/cart'
import { useTrackCartChange } from '@features/track-analytics'
import { styles } from './styles'

export function CartList() {
  const router = useRouter()
  const items = useCartStore((s) => s.items)
  const incrementItem = useCartStore((s) => s.incrementItem)
  const decrementItem = useCartStore((s) => s.decrementItem)
  const removeItem = useCartStore((s) => s.removeItem)
  const track = useTrackCartChange()

  const goToCatalog = useCallback(() => router.navigate('/'), [router])

  const handleIncrement = useCallback(
    (item: CartItem) => {
      incrementItem(item.product.id)
      track({
        type: 'ITEM_INCREMENTED',
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity + 1,
      })
    },
    [incrementItem, track]
  )

  const handleDecrement = useCallback(
    (item: CartItem) => {
      decrementItem(item.product.id)
      if (item.quantity <= 1) {
        track({ type: 'ITEM_REMOVED', productId: item.product.id, productName: item.product.name })
      } else {
        track({
          type: 'ITEM_DECREMENTED',
          productId: item.product.id,
          productName: item.product.name,
          quantity: item.quantity - 1,
        })
      }
    },
    [decrementItem, track]
  )

  const handleRemove = useCallback(
    (item: CartItem) => {
      removeItem(item.product.id)
      track({ type: 'ITEM_REMOVED', productId: item.product.id, productName: item.product.name })
    },
    [removeItem, track]
  )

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
          onIncrement={() => handleIncrement(item)}
          onDecrement={() => handleDecrement(item)}
          onRemove={() => handleRemove(item)}
        />
      ))}
    </ScrollView>
  )
}
