import React, { useState } from 'react'
import { ScrollView, View } from 'react-native'
import { Button, Dialog, Portal, Text, Divider } from 'react-native-paper'
import { StyleSheet } from 'react-native-unistyles'
import { useCartStore } from '@entities/cart'
import { OrderOptions } from '@widgets/order-options'
import { useSubmitOrder } from '@features/submit-order'
import { isOrderError } from '@shared/api'
import { MIN_ORDER_AMOUNT } from '@shared/types'
import { useRouter } from 'expo-router'

export default function OrderScreen() {
  const router = useRouter()
  const [selectedOptionIds, setSelectedOptionIds] = useState<string[]>([])
  const [errorMsg, setErrorMsg] = useState<string | null>(null)

  const items = useCartStore((s) => s.items)
  const total = useCartStore((s) => s.total())
  const clearCart = useCartStore((s) => s.clearCart)
  const submitOrder = useSubmitOrder()

  const handleSubmit = () => {
    setErrorMsg(null)
    submitOrder.mutate(
      { items, selectedOptionIds, total },
      {
        onSuccess: (result) => {
          clearCart()
          router.replace({ pathname: '/order-success', params: { orderId: result.orderId } })
        },
        onError: (err) => {
          if (isOrderError(err)) {
            switch (err.type) {
              case 'SERVICE_UNAVAILABLE':
                setErrorMsg('Сервис временно недоступен. Попробуйте позже.')
                break
              case 'INSUFFICIENT_STOCK':
                setErrorMsg(`Недостаточно товара: ${err.productName}`)
                break
              case 'BELOW_MINIMUM':
                setErrorMsg(`Минимальная сумма заказа ${MIN_ORDER_AMOUNT}₽ (нужно ещё ${MIN_ORDER_AMOUNT - err.current}₽)`)
                break
            }
          } else {
            setErrorMsg('Произошла неизвестная ошибка')
          }
        },
      }
    )
  }

  return (
    <>
      <ScrollView style={styles.scroll} contentContainerStyle={styles.content}>
        <Text variant="titleLarge" style={styles.sectionTitle}>
          Ваш заказ
        </Text>

        {items.map((item) => (
          <View key={item.product.id} style={styles.itemRow}>
            <Text variant="bodyMedium" style={styles.itemName} numberOfLines={1}>
              {item.product.name}
            </Text>
            <Text variant="bodyMedium" style={styles.itemQty}>×{item.quantity}</Text>
            <Text variant="bodyMedium" style={styles.itemTotal}>
              {item.product.price * item.quantity}₽
            </Text>
          </View>
        ))}

        <Divider style={styles.divider} />

        <View style={styles.totalRow}>
          <Text variant="titleMedium">Итого</Text>
          <Text variant="titleLarge" style={styles.totalAmount}>{total}₽</Text>
        </View>

        <Divider style={styles.divider} />

        <OrderOptions selectedIds={selectedOptionIds} onChange={setSelectedOptionIds} />
      </ScrollView>

      <View style={styles.footer}>
        <Button
          mode="contained"
          onPress={handleSubmit}
          loading={submitOrder.isPending}
          disabled={submitOrder.isPending}
          style={styles.submitBtn}
          contentStyle={styles.submitBtnContent}
        >
          {submitOrder.isPending ? 'Оформляем...' : `Подтвердить заказ — ${total}₽`}
        </Button>
      </View>

      <Portal>
        <Dialog visible={!!errorMsg} onDismiss={() => setErrorMsg(null)}>
          <Dialog.Title>Ошибка</Dialog.Title>
          <Dialog.Content>
            <Text variant="bodyMedium">{errorMsg}</Text>
          </Dialog.Content>
          <Dialog.Actions>
            <Button onPress={() => setErrorMsg(null)}>Понятно</Button>
          </Dialog.Actions>
        </Dialog>
      </Portal>
    </>
  )
}

const styles = StyleSheet.create((theme) => ({
  scroll: { flex: 1, backgroundColor: theme.colors.background },
  content: { padding: theme.spacing.md, paddingBottom: 100, gap: theme.spacing.sm },
  sectionTitle: { fontWeight: '700', marginBottom: theme.spacing.sm },
  itemRow: { flexDirection: 'row', alignItems: 'center', gap: theme.spacing.sm },
  itemName: { flex: 1, color: theme.colors.text },
  itemQty: { color: theme.colors.textSecondary, minWidth: 30, textAlign: 'right' },
  itemTotal: { fontWeight: '600', minWidth: 70, textAlign: 'right' },
  divider: { marginVertical: theme.spacing.sm },
  totalRow: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  totalAmount: { fontWeight: '700', color: theme.colors.primary },
  footer: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    padding: theme.spacing.md,
    backgroundColor: theme.colors.surface,
    borderTopWidth: 1,
    borderTopColor: theme.colors.border,
  },
  submitBtn: { borderRadius: theme.radius.md },
  submitBtnContent: { paddingVertical: theme.spacing.xs },
}))
