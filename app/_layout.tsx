import '../src/shared/lib/theme/unistyles'
import React from 'react'
import { Stack } from 'expo-router'
import { PaperProvider } from 'react-native-paper'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { paperTheme, ThemeProvider } from '@shared/lib/theme'

const queryClient = new QueryClient()

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <PaperProvider
          theme={{ colors: paperTheme.colors }}
          settings={{
            icon: (props) => (
              <MaterialCommunityIcons
                name={props.name as any}
                color={props.color}
                size={props.size}
              />
            ),
          }}
        >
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
        </PaperProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
