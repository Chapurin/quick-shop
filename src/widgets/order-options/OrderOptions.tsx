import React from 'react'
import { View, Pressable } from 'react-native'
import { Checkbox, Text } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { ORDER_OPTIONS } from '@shared/api'

interface Props {
  selectedIds: string[]
  onChange: (ids: string[]) => void
}

export function OrderOptions({ selectedIds, onChange }: Props) {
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

const styles = StyleSheet.create((theme) => ({
  container: { gap: theme.spacing.xs },
  title: { fontWeight: '700', marginBottom: theme.spacing.xs, color: theme.colors.text },
  row: { flexDirection: 'row', alignItems: 'center', paddingVertical: theme.spacing.xs, gap: theme.spacing.sm },
  labelGroup: { flex: 1 },
  description: { color: theme.colors.textSecondary },
}))
