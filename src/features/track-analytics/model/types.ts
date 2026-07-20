import type { CartItem } from '@entities/cart'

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
