import React from 'react'
import { View, Image, Pressable } from 'react-native'
import { IconButton, Text } from 'react-native-paper'
import { styles } from './styles'
import type { CartLineItemProps } from './types'

export function CartLineItem({ item, onIncrement, onDecrement, onRemove }: CartLineItemProps) {
  const { product, quantity } = item

  return (
    <View style={styles.card}>
      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text variant="bodyMedium" numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text variant="titleMedium" style={styles.total}>
          {product.price * quantity}₽
        </Text>
      </View>
      <View style={styles.actions}>
        <IconButton
          icon="trash-can-outline"
          size={20}
          onPress={onRemove}
          accessibilityLabel={`Удалить «${product.name}» из корзины`}
        />
        <View style={styles.counter}>
          <Pressable
            style={styles.counterBtn}
            onPress={onDecrement}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Уменьшить количество «${product.name}»`}
          >
            <Text style={styles.counterBtnText}>−</Text>
          </Pressable>
          <Text style={styles.counterValue}>{quantity}</Text>
          <Pressable
            style={styles.counterBtn}
            onPress={onIncrement}
            hitSlop={8}
            accessibilityRole="button"
            accessibilityLabel={`Увеличить количество «${product.name}»`}
          >
            <Text style={styles.counterBtnText}>+</Text>
          </Pressable>
        </View>
      </View>
    </View>
  )
}
