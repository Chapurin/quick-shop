// Иконки для нижней таб-навигации (см. src/app/router/_layout.tsx), используются как tabBarIcon
import React from 'react'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import type { TabIconProps } from './types'

export function renderCatalogIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons
      name={focused ? 'storefront' : 'storefront-outline'}
      color={color}
      size={size}
    />
  )
}

export function renderCartIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons name={focused ? 'cart' : 'cart-outline'} color={color} size={size} />
  )
}

export function renderProfileIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons
      name={focused ? 'account' : 'account-outline'}
      color={color}
      size={size}
    />
  )
}
