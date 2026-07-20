import { delay, randomBetween } from '@shared/lib/async'
import { BelowMinimumError, InsufficientStockError, ServiceUnavailableError } from '@shared/api'
import { MIN_ORDER_AMOUNT } from '@entities/order'
import type { Order, OrderResult } from '@entities/order'

const SERVICE_UNAVAILABLE_RATE = 0.15 // 15% — сервис недоступен
const INSUFFICIENT_STOCK_RATE = 0.1 // 10% — нет товара на складе

export async function submitOrder(order: Order): Promise<OrderResult> {
  await delay(randomBetween(600, 1200))

  // Бизнес-валидация (до случайных ошибок)
  if (order.total < MIN_ORDER_AMOUNT) {
    throw new BelowMinimumError(order.total, MIN_ORDER_AMOUNT)
  }

  // Случайные ошибки сервера
  const roll = Math.random()

  if (roll < SERVICE_UNAVAILABLE_RATE) {
    throw new ServiceUnavailableError()
  }

  if (roll < SERVICE_UNAVAILABLE_RATE + INSUFFICIENT_STOCK_RATE) {
    const randomItem = order.items[Math.floor(Math.random() * order.items.length)]
    throw new InsufficientStockError(randomItem.product.name)
  }

  return { orderId: `ORD-${Date.now()}` }
}
