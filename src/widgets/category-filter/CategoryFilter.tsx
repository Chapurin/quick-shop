import React from 'react'
import { ScrollView } from 'react-native'
import { Chip } from 'react-native-paper'
import { styles } from './styles'
import type { CategoryFilterProps } from './types'

export function CategoryFilter({ categories, selected, onSelect }: CategoryFilterProps) {
  return (
    <ScrollView
      horizontal
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={styles.container}
      style={{
        height: 48,
        flexGrow: 0,
      }}
    >
      <Chip selected={selected === null} onPress={() => onSelect(null)} compact>
        Все
      </Chip>
      {categories.map((category) => (
        <Chip
          key={category}
          selected={selected === category}
          onPress={() => onSelect(selected === category ? null : category)}
          compact
        >
          {category}
        </Chip>
      ))}
    </ScrollView>
  )
}
