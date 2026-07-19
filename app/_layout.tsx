import React from 'react'
import type { ColorValue } from 'react-native'
import { Tabs } from 'expo-router'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { AppProviders } from '@app/providers'
import { useCartStore } from '@entities/cart'

type TabIconProps = Readonly<{ color: ColorValue; size: number; focused: boolean }>

function renderCatalogIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons
      name={focused ? 'storefront' : 'storefront-outline'}
      color={color}
      size={size}
    />
  )
}

function renderCartIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons name={focused ? 'cart' : 'cart-outline'} color={color} size={size} />
  )
}

function renderProfileIcon({ color, size, focused }: TabIconProps) {
  return (
    <MaterialCommunityIcons
      name={focused ? 'account' : 'account-outline'}
      color={color}
      size={size}
    />
  )
}

function RootTabs() {
  const itemCount = useCartStore((s) => s.itemCount())

  return (
    <Tabs screenOptions={{ headerShown: true }}>
      <Tabs.Screen
        name="index"
        options={{ title: 'QuickShop', tabBarLabel: 'Каталог', tabBarIcon: renderCatalogIcon }}
      />
      <Tabs.Screen
        name="cart"
        options={{
          title: 'Корзина',
          headerShown: false,
          tabBarIcon: renderCartIcon,
          tabBarBadge: itemCount > 0 ? itemCount : undefined,
        }}
      />
      <Tabs.Screen name="profile" options={{ title: 'Профиль', tabBarIcon: renderProfileIcon }} />
    </Tabs>
  )
}

export default function RootLayout() {
  return (
    <AppProviders>
      <RootTabs />
    </AppProviders>
  )
}
