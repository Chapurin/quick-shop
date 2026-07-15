import { useMutation } from '@tanstack/react-query'
import { apiService } from '@shared/api'
import { CartItem } from '@shared/types'

export function useTrackCart() {
  return useMutation({
    mutationFn: (items: CartItem[]) =>
      apiService.sendAnalyticsEvent({
        items,
        selectedOptionIds: [],
        total: items.reduce((s, i) => s + i.product.price * i.quantity, 0),
        timestamp: Date.now(),
      }),
  })
}
