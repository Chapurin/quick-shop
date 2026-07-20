import { delay, randomBetween } from '@shared/lib/async'
import { ServiceUnavailableError } from '@shared/api'
import type { AnalyticsEvent } from '../model/types'

const SERVICE_UNAVAILABLE_RATE = 0.25 // 25% — аналитика недоступна

export async function sendAnalyticsEvent(event: AnalyticsEvent): Promise<void> {
  await delay(randomBetween(200, 500))

  if (Math.random() < SERVICE_UNAVAILABLE_RATE) {
    throw new ServiceUnavailableError()
  }
}
