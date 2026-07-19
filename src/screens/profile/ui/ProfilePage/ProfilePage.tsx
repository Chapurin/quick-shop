import React from 'react'
import { View } from 'react-native'
import { Text } from 'react-native-paper'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useUnistyles } from 'react-native-unistyles'
import { styles } from './styles'

export function ProfilePage() {
  const { theme } = useUnistyles()

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons
        name="account-circle-outline"
        size={80}
        color={theme.colors.textSecondary}
      />
      <Text variant="headlineSmall" style={styles.title}>
        Профиль
      </Text>
      <Text variant="bodyMedium" style={styles.description}>
        Здесь появятся ваши данные и история заказов
      </Text>
    </View>
  )
}
