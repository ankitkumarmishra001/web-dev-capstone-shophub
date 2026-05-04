// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  src/components/ProductCard.jsx
//
//  The card that appears in the product grid.
//  Shows: image, name, rating, price, discount, cart button.
//
//  Props:
//    product      – one product object from the data/API
//    isWishlisted – boolean: is this product saved to wishlist?
//    onViewProduct – opens the detail modal when user clicks
//    showToast    – shows a bottom notification message
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addToCart }      from '../store/cartSlice'
import { toggleWishlist } from '../store/wishlistSlice'
import Stars from './Stars'
import Badge from './Badge'

function ProductCard({ product, onViewProduct, isWishlisted, showToast }) {
  const dispatch = useDispatch()

  // track if the product image fails to load (broken URL)
  const [imgError, setImgError] = useState(false)

  // calculate how much % discount to display
  const discount = Math.round((1 - product.price / product.originalPrice) * 100)

  function handleAddToCart() {
    dispatch(addToCart(product))
    showToast(`"${product.name.substring(0, 22)}..." added to cart 🛒`)
  }

  function handleToggleWish() {
    dispatch(toggleWishlist(product.id))
    showToast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ♥')
  }

  // Decide what to show in the image area:
  // - If the image is a URL (starts with http or /) → show <img>
  // - Otherwise treat it as an emoji fallback
  const isUrl = typeof product.image === 'string' &&
    (product.image.startsWith('http') || product.image.startsWith('/'))

  return (
    <div className="
      bg-white rounded-xl border border-gray-200
      flex flex-col overflow-hidden relative
      transition-shadow duration-200 hover:shadow-lg
    ">

      {/* ── Wishlist heart button ── */}
      <button
        onClick={handleToggleWish}
        className={`
          absolute top-2 right-2 z-10
          w-8 h-8 rounded-full border border-gray-200 bg-white
          flex items-center justify-center text-base
          transition-colors hover:bg-red-50
          ${isWishlisted ? 'text-red-500' : 'text-gray-400'}
        `}
      >
        {isWishlisted ? '♥' : '♡'}
      </button>

      {/* ── Product image ── */}
      <div
        onClick={() => onViewProduct(product)}
        className="bg-gray-50 h-44 flex items-center justify-center overflow-hidden cursor-pointer"
      >
        {isUrl && !imgError ? (
          // real image from URL
          <img
            src={product.image}
            alt={product.name}
            onError={() => setImgError(true)}  // if image fails, show emoji instead
            className="w-full h-full object-contain p-3"
          />
        ) : (
          // emoji fallback (or when URL fails to load)
          <span className="text-7xl">{product.image}</span>
        )}
      </div>

      {/* ── Card text content ── */}
      <div className="p-4 flex flex-col flex-1 gap-1.5">

        {/* badges row */}
        <div className="flex items-center gap-1.5 flex-wrap min-h-[20px]">
          {product.badge && <Badge label={product.badge} />}
          {!product.inStock && (
            <span className="text-xs text-red-500 font-semibold">Out of Stock</span>
          )}
        </div>

        {/* product name – clicking opens the detail modal */}
        <p
          onClick={() => onViewProduct(product)}
          className="text-sm font-medium text-gray-900 leading-snug hover:text-blue-700 cursor-pointer"
        >
          {product.name}
        </p>

        {/* star rating */}
        <div className="flex items-center gap-1.5">
          <Stars rating={product.rating} />
          <span className="text-xs text-gray-500">({product.reviews.toLocaleString()})</span>
        </div>

        {/* price + discount */}
        <div className="flex items-baseline gap-2">
          <span className="text-lg font-bold text-red-700">${product.price.toFixed(2)}</span>
          <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
          <span className="text-xs text-green-600 font-semibold">-{discount}%</span>
        </div>

        {/* add to cart button */}
        <button
          disabled={!product.inStock}
          onClick={handleAddToCart}
          className={`
            mt-2 py-2 rounded-lg text-sm font-bold transition-colors
            ${product.inStock
              ? 'bg-yellow-400 hover:bg-yellow-500 text-gray-900 cursor-pointer'
              : 'bg-gray-200 text-gray-400 cursor-not-allowed'}
          `}
        >
          {product.inStock ? 'Add to Cart' : 'Out of Stock'}
        </button>

      </div>
    </div>
  )
}

export default ProductCard
