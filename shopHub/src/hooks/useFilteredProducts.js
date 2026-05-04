// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  src/hooks/useFilteredProducts.js
//
//  Custom hook that handles search + filter + sort logic.
//
//  Why useMemo?
//  Without it, this filter would re-run on EVERY single render
//  even when nothing changed. useMemo only re-runs when one of
//  the inputs (search, category, sort, price) actually changes.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useMemo } from 'react'

// products can come from the API (fetched) or from the local file (fallback)
export function useFilteredProducts({ products, searchQuery, selectedCategory, sortBy, maxPrice }) {

  const filtered = useMemo(() => {

    // --- Step 1: Filter ---
    let list = products.filter(product => {

      // check if product name OR category matches the search text
      const matchesSearch =
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase())

      // check if product belongs to the selected category
      const matchesCategory =
        selectedCategory === 'All' || product.category === selectedCategory

      // check if product price is within budget
      const matchesPrice = product.price <= maxPrice

      // product must pass ALL three checks to be shown
      return matchesSearch && matchesCategory && matchesPrice
    })

    // --- Step 2: Sort ---
    if (sortBy === 'price-low')  list = [...list].sort((a, b) => a.price - b.price)
    if (sortBy === 'price-high') list = [...list].sort((a, b) => b.price - a.price)
    if (sortBy === 'rating')     list = [...list].sort((a, b) => b.rating - a.rating)
    // 'featured' and 'newest' just use the original order from the API/data file

    return list

  }, [products, searchQuery, selectedCategory, sortBy, maxPrice])
  //   ↑ only re-run when one of these values changes

  return filtered
}
