import React from 'react'
import { View } from 'react-native'
import { StyleSheet } from 'react-native-unistyles'
import { Badge } from 'react-native-paper'
import { Stack } from 'expo-router'
import { ProductList } from '@widgets/product-list'
import { CartSummary } from '@widgets/cart-summary'
import { useCartStore } from '@entities/cart'

export default function CatalogScreen() {
  const itemCount = useCartStore((s) => s.itemCount())

  return (
    <View style={styles.container}>
      <Stack.Screen
        options={{
          title: 'QuickShop',
          headerRight: () =>
            itemCount > 0 ? (
              <Badge style={styles.badge}>{itemCount}</Badge>
            ) : null,
        }}
      />
      <ProductList />
      <CartSummary />
    </View>
  )
}

const styles = StyleSheet.create((theme) => ({
  container: { flex: 1, backgroundColor: theme.colors.background },
  badge: { marginRight: theme.spacing.md, backgroundColor: theme.colors.badge },
}))
