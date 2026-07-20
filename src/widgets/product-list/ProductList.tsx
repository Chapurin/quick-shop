import React, { useCallback, useMemo } from 'react'
import { View } from 'react-native'
import { ActivityIndicator, Text } from 'react-native-paper'
import { FlashList } from '@shopify/flash-list'
import { useProducts, ProductCard } from '@entities/product'
import { useCartStore } from '@entities/cart'
import { useTrackCartChange } from '@features/track-analytics'
import { Product } from '@shared/types'
import { styles } from './styles'
import type { ProductListProps } from './types'

export function ProductList({ category, query }: ProductListProps) {
  const { data: products, isLoading } = useProducts()
  const { items, addItem, incrementItem, decrementItem } = useCartStore()
  const track = useTrackCartChange()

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

  const handleAdd = useCallback(
    (product: Product) => {
      addItem(product)
      track({ type: 'ITEM_ADDED', productId: product.id, productName: product.name })
    },
    [addItem, track]
  )

  const handleIncrement = useCallback(
    (product: Product) => {
      incrementItem(product.id)
      track({
        type: 'ITEM_INCREMENTED',
        productId: product.id,
        productName: product.name,
        quantity: getQuantity(product.id) + 1,
      })
    },
    [incrementItem, getQuantity, track]
  )

  const handleDecrement = useCallback(
    (product: Product) => {
      decrementItem(product.id)
      const remainingQuantity = getQuantity(product.id) - 1
      if (remainingQuantity <= 0) {
        track({ type: 'ITEM_REMOVED', productId: product.id, productName: product.name })
      } else {
        track({
          type: 'ITEM_DECREMENTED',
          productId: product.id,
          productName: product.name,
          quantity: remainingQuantity,
        })
      }
    },
    [decrementItem, getQuantity, track]
  )

  const renderProduct = useCallback(
    ({ item }: { item: Product }) => (
      <ProductCard
        product={item}
        quantity={getQuantity(item.id)}
        onAdd={() => handleAdd(item)}
        onIncrement={() => handleIncrement(item)}
        onDecrement={() => handleDecrement(item)}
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
    <FlashList
      data={filteredProducts}
      keyExtractor={(item) => item.id}
      renderItem={renderProduct}
      contentContainerStyle={styles.list}
    />
  )
}
