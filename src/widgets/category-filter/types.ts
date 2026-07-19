export type CategoryFilterProps = Readonly<{
  categories: string[]
  selected: string | null
  onSelect: (category: string | null) => void
}>
