import React from 'react'
import { View } from 'react-native'
import { Button, Text } from 'react-native-paper'
import { useLocalSearchParams, useRouter } from 'expo-router'
import MaterialCommunityIcons from '@expo/vector-icons/MaterialCommunityIcons'
import { useUnistyles } from 'react-native-unistyles'
import { styles } from './styles'

export function OrderSuccessPage() {
  const { theme } = useUnistyles()
  const router = useRouter()
  const { orderId } = useLocalSearchParams<{ orderId: string }>()

  return (
    <View style={styles.container}>
      <MaterialCommunityIcons name="check-circle" size={80} color={theme.colors.success} />
      <Text variant="headlineMedium" style={styles.title}>
        Заказ оформлен!
      </Text>
      <Text variant="bodyMedium" style={styles.subtitle}>
        Номер заказа: {orderId}
      </Text>
      <Text variant="bodyMedium" style={styles.description}>
        Мы свяжемся с вами для уточнения деталей доставки.
      </Text>
      <Button
        mode="contained"
        style={styles.btn}
        onPress={() => {
          router.dismissTo('/cart')
          router.navigate('/')
        }}
      >
        Вернуться в каталог
      </Button>
    </View>
  )
}
