import { useMutation } from '@tanstack/react-query'
import { submitOrder } from './api/submitOrder'
import type { Order } from '@entities/order'

export function useSubmitOrder() {
  return useMutation({
    mutationFn: (order: Order) => submitOrder(order),
  })
}
