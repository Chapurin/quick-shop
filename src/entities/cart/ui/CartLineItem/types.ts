import { CartItem } from '@shared/types'

export type CartLineItemProps = Readonly<{
  item: CartItem
  onIncrement: () => void
  onDecrement: () => void
  onRemove: () => void
}>
