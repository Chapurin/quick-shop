import '@shared/lib/theme/unistyles'
import React from 'react'
import { PaperProvider } from 'react-native-paper'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { paperTheme, ThemeProvider } from '@shared/lib/theme'

const queryClient = new QueryClient()

export function AppProviders({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeProvider>
        <PaperProvider
          theme={{ colors: paperTheme.colors }}
          settings={{
            icon: (props) => (
              <MaterialCommunityIcons
                name={props.name}
                color={props.color}
                size={props.size}
              />
            ),
          }}
        >
          {children}
        </PaperProvider>
      </ThemeProvider>
    </QueryClientProvider>
  )
}
