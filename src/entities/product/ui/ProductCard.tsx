import React from 'react'
import { View, Image, Pressable } from 'react-native'
import { Text } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { Product } from '@shared/types'

interface Props {
  product: Product
  quantity: number
  onAdd: () => void
  onIncrement: () => void
  onDecrement: () => void
}

export function ProductCard({ product, quantity, onAdd, onIncrement, onDecrement }: Props) {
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

const styles = StyleSheet.create((theme) => ({
  card: {
    backgroundColor: theme.colors.surface,
    borderRadius: theme.radius.md,
    marginHorizontal: theme.spacing.md,
    marginVertical: theme.spacing.xs,
    flexDirection: 'row',
    overflow: 'hidden',
    elevation: 1,
    shadowColor: '#000',
    shadowOpacity: 0.06,
    shadowOffset: { width: 0, height: 1 },
    shadowRadius: 3,
  },
  image: { width: 88, height: 88 },
  info: {
    flex: 1,
    padding: theme.spacing.sm,
    justifyContent: 'space-between',
  },
  name: { color: theme.colors.text, fontWeight: '500' },
  category: { color: theme.colors.textSecondary },
  footer: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  price: { color: theme.colors.text, fontWeight: '700' },
  addBtn: {
    width: 32,
    height: 32,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addBtnText: { color: '#fff', fontSize: 20, lineHeight: 22, fontWeight: '600' },
  counter: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  counterBtn: {
    width: 28,
    height: 28,
    borderRadius: theme.radius.full,
    backgroundColor: theme.colors.primaryLight,
    alignItems: 'center',
    justifyContent: 'center',
  },
  counterBtnText: {
    color: theme.colors.primaryDark,
    fontSize: 18,
    lineHeight: 20,
    fontWeight: '600',
  },
  counterValue: {
    fontSize: 16,
    fontWeight: '700',
    color: theme.colors.text,
    minWidth: 20,
    textAlign: 'center',
  },
}))
