import React, { useCallback } from 'react'
import { View, Pressable } from 'react-native'
import { Checkbox, Text } from 'react-native-paper'
import { ORDER_OPTIONS } from '@entities/order'
import type { OrderOption } from '@entities/order'
import { useCartStore } from '@entities/cart'
import { useTrackCartChange } from '@features/track-analytics'
import { styles } from './styles'

export function OrderOptions() {
  const selectedIds = useCartStore((s) => s.selectedOptionIds)
  const toggleOption = useCartStore((s) => s.toggleOption)
  const track = useTrackCartChange()

  const handleToggle = useCallback(
    (option: OrderOption) => {
      const willBeSelected = !selectedIds.includes(option.id)
      toggleOption(option.id)
      track({
        type: 'OPTION_TOGGLED',
        optionId: option.id,
        optionLabel: option.label,
        selected: willBeSelected,
      })
    },
    [toggleOption, selectedIds, track]
  )

  return (
    <View style={styles.container}>
      <Text variant="titleMedium" style={styles.title}>
        Параметры доставки
      </Text>
      {ORDER_OPTIONS.map((option) => (
        <Pressable key={option.id} style={styles.row} onPress={() => handleToggle(option)}>
          <Checkbox
            status={selectedIds.includes(option.id) ? 'checked' : 'unchecked'}
            onPress={() => handleToggle(option)}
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
