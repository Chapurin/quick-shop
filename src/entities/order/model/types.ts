import type { CartItem } from '@entities/cart'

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

export interface OrderResult {
  orderId: string
}

export const MIN_ORDER_AMOUNT = 1000
