import React from 'react'
import { View } from 'react-native'
import { CartList } from '@widgets/cart-list'
import { CartSummary } from '@widgets/cart-summary'
import { styles } from './styles'

export function CartPage() {
  return (
    <View style={styles.container}>
      <CartList />
      <CartSummary />
    </View>
  )
}
