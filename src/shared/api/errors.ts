import { MIN_ORDER_AMOUNT } from '../types'

export class ServiceUnavailableError extends Error {
  readonly type = 'SERVICE_UNAVAILABLE' as const

  constructor() {
    super('Сервис временно недоступен. Попробуйте позже.')
    this.name = 'ServiceUnavailableError'
  }
}

export class InsufficientStockError extends Error {
  readonly type = 'INSUFFICIENT_STOCK' as const

  constructor(public readonly productName: string) {
    super(`Недостаточно товара на складе: ${productName}`)
    this.name = 'InsufficientStockError'
  }
}

export class BelowMinimumError extends Error {
  readonly type = 'BELOW_MINIMUM' as const

  constructor(public readonly current: number) {
    super(`Минимальная сумма заказа — ${MIN_ORDER_AMOUNT}₽. Сейчас: ${current}₽`)
    this.name = 'BelowMinimumError'
  }
}

export type KnownOrderError =
  | ServiceUnavailableError
  | InsufficientStockError
  | BelowMinimumError

export type KnownAnalyticsError = ServiceUnavailableError

export function isOrderError(e: unknown): e is KnownOrderError {
  return (
    e instanceof ServiceUnavailableError ||
    e instanceof InsufficientStockError ||
    e instanceof BelowMinimumError
  )
}

export function isAnalyticsError(e: unknown): e is KnownAnalyticsError {
  return e instanceof ServiceUnavailableError
}
