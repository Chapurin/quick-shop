import React, { useCallback, useMemo } from 'react'
import { View } from 'react-native'
import { ActivityIndicator, Snackbar, Text } from 'react-native-paper'
import { FlashList } from '@shopify/flash-list'
import { useProducts, ProductCard } from '@entities/product'
import { useCartStore } from '@entities/cart'
import { useTrackCart } from '@features/track-analytics'
import { Product } from '@shared/types'
import { styles } from './styles'
import type { ProductListProps } from './types'

export function ProductList({ category, query }: ProductListProps) {
  const { data: products, isLoading } = useProducts()
  const { items, addItem, incrementItem, decrementItem } = useCartStore()
  const trackCart = useTrackCart()
  const [analyticsError, setAnalyticsError] = React.useState(false)

  const filteredProducts = useMemo(() => {
    if (!products) return products
    const normalizedQuery = query.trim().toLowerCase()
    return products.filter((product) => {
      const matchesCategory = !category || product.category === category
      const matchesQuery = !normalizedQuery || product.name.toLowerCase().includes(normalizedQuery)
      return matchesCategory && matchesQuery
    })
  }, [products, category, query])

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

  const renderProduct = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        quantity={getQuantity(item.id)}
        onAdd={() => handleAdd(item)}
        onIncrement={() => handleIncrement(item.id)}
        onDecrement={() => handleDecrement(item.id)}
      />
    ),
    [getQuantity, handleAdd, handleIncrement, handleDecrement]
  )

  if (isLoading || !filteredProducts) {
    return (
      <View style={styles.centered}>
        <ActivityIndicator size="large" />
      </View>
    )
  }

  if (filteredProducts.length === 0) {
    return (
      <View style={styles.centered}>
        <Text variant="bodyMedium" style={styles.emptyText}>
          Ничего не найдено
        </Text>
      </View>
    )
  }

  return (
    <>
      <FlashList
        data={filteredProducts}
        keyExtractor={(item) => item.id}
        renderItem={renderProduct}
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
