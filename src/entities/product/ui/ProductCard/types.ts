import { Product } from '../../model/types'

export type ProductCardProps = Readonly<{
  product: Product
  quantity: number
  onAdd: () => void
  onIncrement: () => void
  onDecrement: () => void
}>
