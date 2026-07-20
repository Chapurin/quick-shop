import { create } from 'zustand'
import type { Product } from '@entities/product'
import { CartItem } from './types'

interface CartState {
  items: CartItem[]
  selectedOptionIds: string[]
  addItem: (product: Product) => void
  removeItem: (productId: string) => void
  incrementItem: (productId: string) => void
  decrementItem: (productId: string) => void
  toggleOption: (optionId: string) => void
  clearCart: () => void
  total: () => number
  itemCount: () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  selectedOptionIds: [],

  addItem: (product) => {
    set((state) => {
      const existing = state.items.find((i) => i.product.id === product.id)
      if (existing) {
        return {
          items: state.items.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          ),
        }
      }
      return { items: [...state.items, { product, quantity: 1 }] }
    })
  },

  removeItem: (productId) => {
    set((state) => ({ items: state.items.filter((i) => i.product.id !== productId) }))
  },

  incrementItem: (productId) => {
    set((state) => ({
      items: state.items.map((i) =>
        i.product.id === productId ? { ...i, quantity: i.quantity + 1 } : i
      ),
    }))
  },

  decrementItem: (productId) => {
    set((state) => {
      const item = state.items.find((i) => i.product.id === productId)
      if (!item) return state
      if (item.quantity === 1) {
        return { items: state.items.filter((i) => i.product.id !== productId) }
      }
      return {
        items: state.items.map((i) =>
          i.product.id === productId ? { ...i, quantity: i.quantity - 1 } : i
        ),
      }
    })
  },

  toggleOption: (optionId) => {
    set((state) => ({
      selectedOptionIds: state.selectedOptionIds.includes(optionId)
        ? state.selectedOptionIds.filter((id) => id !== optionId)
        : [...state.selectedOptionIds, optionId],
    }))
  },

  clearCart: () => set({ items: [], selectedOptionIds: [] }),

  total: () => get().items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),

  itemCount: () => get().items.reduce((sum, i) => sum + i.quantity, 0),
}))
