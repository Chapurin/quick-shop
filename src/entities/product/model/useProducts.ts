import { useQuery } from '@tanstack/react-query'
import { generateProducts } from '@shared/api'

const PRODUCTS = generateProducts(1000)

export function useProducts() {
  return useQuery({
    queryKey: ['products'],
    queryFn: () => PRODUCTS,
    staleTime: Infinity,
  })
}
