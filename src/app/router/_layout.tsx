import React from 'react'
import { Tabs } from 'expo-router'
import { AppProviders } from '@app/providers'
import { renderCatalogIcon, renderCartIcon, renderProfileIcon } from '@shared/ui/TabBarIcons'
import { useCartStore } from '@entities/cart'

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
