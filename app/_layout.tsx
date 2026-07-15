import React from 'react'
import { Stack } from 'expo-router'
import { AppProviders } from '@app/providers'

export default function RootLayout() {
  return (
    <AppProviders>
      <Stack>
        <Stack.Screen name="index" options={{ title: 'QuickShop', headerShown: true }} />
        <Stack.Screen
          name="order"
          options={{ title: 'Оформление заказа', presentation: 'modal', headerShown: true }}
        />
        <Stack.Screen
          name="order-success"
          options={{ title: 'Заказ оформлен', presentation: 'modal', headerShown: true, gestureEnabled: false }}
        />
      </Stack>
    </AppProviders>
  )
}
