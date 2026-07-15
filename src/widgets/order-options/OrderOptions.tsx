import React from 'react'
import { View, Pressable } from 'react-native'
import { Checkbox, Text } from 'react-native-paper'
import { ORDER_OPTIONS } from '@shared/api'
import { styles } from './styles'
import type { OrderOptionsProps } from './types'

export function OrderOptions({ selectedIds, onChange }: OrderOptionsProps) {
  const toggle = (id: string) => {
    onChange(
      selectedIds.includes(id)
        ? selectedIds.filter((s) => s !== id)
        : [...selectedIds, id]
    )
  }

  return (
    <View style={styles.container}>
      <Text variant="titleMedium" style={styles.title}>
        Параметры доставки
      </Text>
      {ORDER_OPTIONS.map((option) => (
        <Pressable key={option.id} style={styles.row} onPress={() => toggle(option.id)}>
          <Checkbox
            status={selectedIds.includes(option.id) ? 'checked' : 'unchecked'}
            onPress={() => toggle(option.id)}
          />
          <View style={styles.labelGroup}>
            <Text variant="bodyMedium">{option.label}</Text>
            <Text variant="bodySmall" style={styles.description}>
              {option.description}
            </Text>
          </View>
        </Pressable>
      ))}
    </View>
  )
}
