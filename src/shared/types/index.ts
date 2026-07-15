export type ProductUnit = 'шт' | 'кг' | 'л' | 'г' | 'мл'

export interface Product {
  id: string
  name: string
  category: string
  price: number // в рублях
  unit: ProductUnit
  imageUrl: string
}

export interface CartItem {
  product: Product
  quantity: number
}

export interface OrderOption {
  id: string
  label: string
  description: string
}

export interface Order {
  items: CartItem[]
  selectedOptionIds: string[]
  total: number
}

export interface AnalyticsEvent {
  items: CartItem[]
  selectedOptionIds: string[]
  total: number
  timestamp: number
}

export interface OrderResult {
  orderId: string
}

// ── Ошибки бэкенда ──────────────────────────────────────────────

export type OrderError =
  | { type: 'SERVICE_UNAVAILABLE' }
  | { type: 'INSUFFICIENT_STOCK'; productName: string }
  | { type: 'BELOW_MINIMUM'; minimum: number; current: number }

export type AnalyticsError =
  | { type: 'SERVICE_UNAVAILABLE' }

export const MIN_ORDER_AMOUNT = 1000
