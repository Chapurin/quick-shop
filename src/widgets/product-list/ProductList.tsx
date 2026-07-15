import React, { useCallback } from 'react'
import { View } from 'react-native'
import { ActivityIndicator, Snackbar } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { FlashList } from '@shopify/flash-list'
import { useProducts, ProductCard } from '@entities/product'
import { useCartStore } from '@entities/cart'
import { useTrackCart } from '@features/track-analytics'
import { Product } from '@shared/types'

export function ProductList() {
  const { data: products, isLoading } = useProducts()
  const { items, addItem, incrementItem, decrementItem } = useCartStore()
  const trackCart = useTrackCart()
  const [analyticsError, setAnalyticsError] = React.useState(false)

  const getQuantity = useCallback(
    (productId: string) => items.find((i) => i.product.id === productId)?.quantity ?? 0,
    [items]
  )

  const track = useCallback(() => {
    trackCart.mutate(items, { onError: () => setAnalyticsError(true) })
  }, [items, trackCart])

  const handleAdd = useCallback(
    (product: Product) => { addItem(product); track() },
    [addItem, track]
  )

  const handleIncrement = useCallback(
    (productId: string) => { incrementItem(productId); track() },
    [incrementItem, track]
  )

  const handleDecrement = useCallback(
    (productId: string) => { decrementItem(productId); track() },
    [decrementItem, track]
  )

  if (isLoading || !products) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  return (
    <>
      <FlashList
        data={products}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ProductCard
            product={item}
            quantity={getQuantity(item.id)}
            onAdd={() => handleAdd(item)}
            onIncrement={() => handleIncrement(item.id)}
            onDecrement={() => handleDecrement(item.id)}
          />
        )}
        contentContainerStyle={styles.list}
      />
      <Snackbar
        visible={analyticsError}
        onDismiss={() => setAnalyticsError(false)}
        duration={3000}
        style={styles.snackbar}
      >
        Аналитика временно недоступна
      </Snackbar>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  centered: { flex: 1, alignItems: 'center', justifyContent: 'center' },
  list: { paddingVertical: theme.spacing.sm, paddingBottom: 80 },
  snackbar: { backgroundColor: theme.colors.warning },
}))
