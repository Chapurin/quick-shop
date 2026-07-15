import { useMutation } from '@tanstack/react-query'
import { apiService } from '@shared/api'
import { Order } from '@shared/types'

export function useSubmitOrder() {
  return useMutation({
    mutationFn: (order: Order) => apiService.submitOrder(order),
  })
}
