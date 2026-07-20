import { useCallback } from 'react'
import { useMutation } from '@tanstack/react-query'
import { apiService } from '@shared/api'
import { useCartStore } from '@entities/cart'
import type { AnalyticsEvent, CartChangeAction } from '@shared/types'

export function useTrackCartChange() {
  const mutation = useMutation({
    mutationFn: (event: AnalyticsEvent) => apiService.sendAnalyticsEvent(event),
    onSuccess: (_result, event) => {
      console.log('[analytics] событие отправлено:', event)
    },
    onError: (error, event) => {
      console.error('[analytics] не удалось отправить событие:', event, error)
    },
  })

  return useCallback((action: CartChangeAction) => {
    const { items, selectedOptionIds, total } = useCartStore.getState()
    const event: AnalyticsEvent = {
      action,
      items,
      selectedOptionIds,
      total: total(),
      timestamp: Date.now(),
    }
    mutation.mutate(event)
  }, [mutation])
}
