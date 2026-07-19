import React, { useCallback } from 'react'
import { View } from 'react-native'
import { Stack } from 'expo-router'
import { ProductList } from '@widgets/product-list'
import { CartSummary } from '@widgets/cart-summary'
import { useCartStore } from '@entities/cart'
import { CartBadge } from './ui/CartBadge'
import { styles } from './styles'

export function CatalogPage() {
  const itemCount = useCartStore((s) => s.itemCount())
  const renderCartBadge = useCallback(() => <CartBadge itemCount={itemCount} />, [itemCount])

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'QuickShop',
          headerRight: renderCartBadge,
        }}
      />
      <ProductList />
      <CartSummary />
    </View>
  )
}
