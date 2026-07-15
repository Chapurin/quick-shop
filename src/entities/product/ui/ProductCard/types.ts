import { Product } from '@shared/types'

export type ProductCardProps = Readonly<{
  product: Product
  quantity: number
  onAdd: () => void
  onIncrement: () => void
  onDecrement: () => void
}>
