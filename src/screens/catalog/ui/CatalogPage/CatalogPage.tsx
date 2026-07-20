import React, { useState } from 'react'
import { View } from 'react-native'
import { Searchbar } from 'react-native-paper'
import { ProductList } from '@widgets/product-list'
import { CartSummary } from '@widgets/cart-summary'
import { CategoryFilter } from '@widgets/category-filter'
import { CATEGORIES } from '@entities/product'
import { styles } from './styles'

export function CatalogPage() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState<string | null>(null)

  return (
    <View style={styles.container}>
      <Searchbar
        placeholder="Поиск товаров"
        value={query}
        onChangeText={setQuery}
        style={styles.search}
      />
      <CategoryFilter categories={CATEGORIES} selected={category} onSelect={setCategory} />
      <ProductList category={category} query={query} />
      <CartSummary />
    </View>
  )
}
