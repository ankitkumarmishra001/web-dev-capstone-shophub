// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  src/pages/HomePage.jsx
//
//  Main page showing the hero banner, filter bar, and product grid.
//
//  This is where the Fetch API hook is used.
//  useFetchProducts() makes a real HTTP request to FakeStore API,
//  then useFilteredProducts() filters/sorts the results.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState } from 'react'
import { useSelector } from 'react-redux'

import { useFetchProducts }    from '../hooks/useFetchProducts'      // ← Fetch API
import { useFilteredProducts } from '../hooks/useFilteredProducts'   // ← search/filter/sort

import { SORT_OPTIONS } from '../data/products'
import ProductCard  from '../components/ProductCard'
import ProductModal from '../components/ProductModal'

function HomePage({ searchQuery, selectedCategory, onCategoryChange, showToast }) {
  const wishlistIds = useSelector(s => s.wishlist.ids)

  // local state for filter controls
  const [sortBy,   setSortBy]   = useState('featured')
  const [maxPrice, setMaxPrice] = useState(1000)
  const [activeProduct, setActiveProduct] = useState(null)  // modal open/close

  // --- Fetch API ---
  // This calls https://fakestoreapi.com/products and gives us:
  //   products → array of product objects (real API data)
  //   loading  → true while waiting for the response
  //   error    → error message if fetch failed (we show local data instead)
  const { products: fetchedProducts, loading, error } = useFetchProducts()

  // --- Filter + sort the fetched products ---
  const products = useFilteredProducts({
    products: fetchedProducts,   // pass fetched data into the filter hook
    searchQuery,
    selectedCategory,
    sortBy,
    maxPrice,
  })

  function clearFilters() {
    onCategoryChange('All')
    setSortBy('featured')
    setMaxPrice(1000)
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-5">

      {/* ── Hero Banner ── */}
      {!searchQuery && selectedCategory === 'All' && (
        <div className="relative overflow-hidden rounded-2xl mb-6 p-8 bg-gradient-to-r from-blue-900 to-blue-600 text-white">
          <div className="relative z-10">
            <p className="text-xs font-semibold tracking-widest uppercase opacity-75 mb-1">
              Today's Deal
            </p>
            <h1 className="text-3xl font-black leading-tight mb-3">
              Up to 40% Off<br />Top Electronics
            </h1>
            <p className="opacity-80 text-sm mb-5">
              Limited-time offers on headphones, laptops & more.
            </p>
            <button
              onClick={() => onCategoryChange('Electronics')}
              className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-6 py-3 rounded-lg text-sm transition-colors"
            >
              Shop Now →
            </button>
          </div>
          <span className="absolute right-6 top-1/2 -translate-y-1/2 text-9xl opacity-20 select-none">🎧</span>
        </div>
      )}

      {/* ── API status messages ── */}

      {/* Loading spinner while API request is in progress */}
      {loading && (
        <div className="flex justify-center items-center py-10 gap-3 text-gray-500">
          <div className="w-6 h-6 border-2 border-yellow-400 border-t-transparent rounded-full animate-spin" />
          <span className="text-sm">Loading products...</span>
        </div>
      )}

      {/* Warning banner when API failed and we're using local fallback data */}
      {error && !loading && (
        <div className="mb-4 px-4 py-3 bg-yellow-50 border border-yellow-300 rounded-lg text-yellow-800 text-xs flex items-center gap-2">
          <span>⚠️</span>
          <span>{error}</span>
        </div>
      )}

      {/* ── Filter / sort bar ── */}
      {!loading && (
        <div className="flex flex-wrap items-center gap-3 mb-5">
          <span className="text-sm text-gray-500">{products.length} results</span>

          <div className="flex items-center gap-2 ml-auto flex-wrap">
            {/* max price slider */}
            <label className="text-xs text-gray-500">
              Max: <strong className="text-gray-800">${maxPrice}</strong>
            </label>
            <input
              type="range"
              min={0} max={1000} step={50}
              value={maxPrice}
              onChange={e => setMaxPrice(Number(e.target.value))}
              className="w-24 accent-yellow-400"
            />

            {/* sort dropdown */}
            <select
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="text-sm border border-gray-300 rounded-lg px-3 py-1.5 bg-white cursor-pointer outline-none"
            >
              {SORT_OPTIONS.map(o => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>
        </div>
      )}

      {/* ── Product grid ── */}
      {!loading && products.length === 0 && (
        <div className="flex flex-col items-center py-20 text-gray-400">
          <span className="text-6xl mb-4">🔍</span>
          <p className="text-xl font-semibold mb-1 text-gray-600">No products found</p>
          <p className="text-sm mb-5">Try adjusting your search, category, or price filter.</p>
          <button
            onClick={clearFilters}
            className="bg-yellow-400 hover:bg-yellow-500 text-gray-900 font-bold px-5 py-2 rounded-lg text-sm"
          >
            Clear Filters
          </button>
        </div>
      )}

      {!loading && products.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlistIds.includes(product.id)}
              onViewProduct={setActiveProduct}
              showToast={showToast}
            />
          ))}
        </div>
      )}

      {/* ── Product detail modal ── */}
      {activeProduct && (
        <ProductModal
          product={activeProduct}
          onClose={() => setActiveProduct(null)}
          showToast={showToast}
        />
      )}

    </div>
  )
}

export default HomePage
