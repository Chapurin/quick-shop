export type ProductUnit = 'шт' | 'кг' | 'л' | 'г' | 'мл'

export interface Product {
  id: string
  name: string
  category: string
  price: number // в рублях
  unit: ProductUnit
  imageUrl: string
}
