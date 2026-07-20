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

// ── Действия, меняющие корзину (для аналитики) ───────────────────

export type CartChangeAction =
  | { type: 'ITEM_ADDED'; productId: string; productName: string }
  | { type: 'ITEM_INCREMENTED'; productId: string; productName: string; quantity: number }
  | { type: 'ITEM_DECREMENTED'; productId: string; productName: string; quantity: number }
  | { type: 'ITEM_REMOVED'; productId: string; productName: string }
  | { type: 'OPTION_TOGGLED'; optionId: string; optionLabel: string; selected: boolean }

export interface AnalyticsEvent {
  action: CartChangeAction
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
