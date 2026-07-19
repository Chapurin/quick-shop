import '@shared/lib/theme/unistyles'
import React from 'react'
import { PaperProvider } from 'react-native-paper'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useUnistyles } from 'react-native-unistyles'
import { paperLightTheme, paperDarkTheme } from '@shared/lib/theme'

const queryClient = new QueryClient()

type PaperSettings = NonNullable<React.ComponentProps<typeof PaperProvider>['settings']>

const renderPaperIcon: NonNullable<PaperSettings['icon']> = (props) => (
  <MaterialCommunityIcons
    name={props.name}
    color={props.color}
    size={props.size}
  />
)

export function AppProviders({ children }: Readonly<{ children: React.ReactNode }>) {
  const { rt } = useUnistyles()
  const paperTheme = rt.themeName === 'dark' ? paperDarkTheme : paperLightTheme

  return (
    <QueryClientProvider client={queryClient}>
      <PaperProvider
        theme={paperTheme}
        settings={{ icon: renderPaperIcon }}
      >
        {children}
      </PaperProvider>
    </QueryClientProvider>
  )
}
