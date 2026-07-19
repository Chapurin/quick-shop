import React from 'react'
import { Badge } from 'react-native-paper'
import { styles } from './styles'
import type { CartBadgeProps } from './types'

export function CartBadge({ itemCount }: CartBadgeProps) {
  if (itemCount === 0) return null

  return <Badge style={styles.badge}>{itemCount}</Badge>
}
