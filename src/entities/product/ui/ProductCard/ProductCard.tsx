import React from 'react'
import { View, Image, Pressable } from 'react-native'
import { Text } from 'react-native-paper'
import { styles } from './styles'
import type { ProductCardProps } from './types'

export function ProductCard({ product, quantity, onAdd, onIncrement, onDecrement }: ProductCardProps) {
  return (
    <View style={styles.card}>
      <Image source={{ uri: product.imageUrl }} style={styles.image} />
      <View style={styles.info}>
        <Text variant="bodyMedium" numberOfLines={2} style={styles.name}>
          {product.name}
        </Text>
        <Text variant="bodySmall" style={styles.category}>
          {product.category}
        </Text>
        <View style={styles.footer}>
          <Text variant="titleMedium" style={styles.price}>
            {product.price}₽/{product.unit}
          </Text>
          {quantity === 0 ? (
            <Pressable style={styles.addBtn} onPress={onAdd}>
              <Text style={styles.addBtnText}>+</Text>
            </Pressable>
          ) : (
            <View style={styles.counter}>
              <Pressable style={styles.counterBtn} onPress={onDecrement}>
                <Text style={styles.counterBtnText}>−</Text>
              </Pressable>
              <Text style={styles.counterValue}>{quantity}</Text>
              <Pressable style={styles.counterBtn} onPress={onIncrement}>
                <Text style={styles.counterBtnText}>+</Text>
              </Pressable>
            </View>
          )}
        </View>
      </View>
    </View>
  )
}
