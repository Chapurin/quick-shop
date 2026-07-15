import { AnalyticsEvent, Order, OrderResult, MIN_ORDER_AMOUNT } from '../types'
import {
  BelowMinimumError,
  InsufficientStockError,
  ServiceUnavailableError,
} from './errors'

// ── Вероятности ошибок ───────────────────────────────────────────

const ERROR_RATES = {
  order: {
    serviceUnavailable: 0.15,  // 15% — сервис недоступен
    insufficientStock:  0.10,  // 10% — нет товара на складе
  },
  analytics: {
    serviceUnavailable: 0.25,  // 25% — аналитика недоступна
  },
}

// ── Утилита ──────────────────────────────────────────────────────

function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

function randomBetween(min: number, max: number): number {
  return min + Math.random() * (max - min)
}

// ── Сервис ───────────────────────────────────────────────────────

export class MockApiService {
  // Отправка заказа
  async submitOrder(order: Order): Promise<OrderResult> {
    await delay(randomBetween(600, 1200))

    // Бизнес-валидация (до случайных ошибок)
    if (order.total < MIN_ORDER_AMOUNT) {
      throw new BelowMinimumError(order.total)
    }

    // Случайные ошибки сервера
    const roll = Math.random()

    if (roll < ERROR_RATES.order.serviceUnavailable) {
      throw new ServiceUnavailableError()
    }

    if (roll < ERROR_RATES.order.serviceUnavailable + ERROR_RATES.order.insufficientStock) {
      const randomItem = order.items[Math.floor(Math.random() * order.items.length)]
      throw new InsufficientStockError(randomItem.product.name)
    }

    return { orderId: `ORD-${Date.now()}` }
  }

  // Отправка аналитического события
  async sendAnalyticsEvent(event: AnalyticsEvent): Promise<void> {
    await delay(randomBetween(200, 500))

    if (Math.random() < ERROR_RATES.analytics.serviceUnavailable) {
      throw new ServiceUnavailableError()
    }
  }
}

export const apiService = new MockApiService()
