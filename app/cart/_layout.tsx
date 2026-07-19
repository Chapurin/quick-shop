import React from 'react'
import { Stack } from 'expo-router'

export default function CartLayout() {
  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: 'Корзина' }} />
      <Stack.Screen name="checkout" options={{ title: 'Оформление заказа' }} />
      <Stack.Screen
        name="success"
        options={{ headerShown: false, gestureEnabled: false }}
      />
    </Stack>
  )
}
