// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
//  src/components/ProductModal.jsx
//
//  Full product detail popup. Opens when user clicks a card.
//  Shows: big image, description, price, qty picker, actions.
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addToCart }      from '../store/cartSlice'
import { toggleWishlist } from '../store/wishlistSlice'
import Stars from './Stars'
import Badge from './Badge'

function ProductModal({ product, onClose, showToast }) {
  const dispatch    = useDispatch()
  const wishlistIds = useSelector(s => s.wishlist.ids)

  const [qty, setQty]       = useState(1)
  const [imgError, setImgError] = useState(false)

  const isWishlisted = wishlistIds.includes(product.id)
  const discount     = Math.round((1 - product.price / product.originalPrice) * 100)

  const isUrl = typeof product.image === 'string' &&
    (product.image.startsWith('http') || product.image.startsWith('/'))

  function handleAddToCart() {
    for (let i = 0; i < qty; i++) dispatch(addToCart(product))
    showToast(`${qty}× "${product.name.substring(0, 22)}..." added to cart 🛒`)
    onClose()
  }

  function handleWishlist() {
    dispatch(toggleWishlist(product.id))
    showToast(isWishlisted ? 'Removed from wishlist' : 'Saved to wishlist ♥')
  }

  return (
    // dark overlay – click outside to close
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 animate-fadeIn"
      onClick={onClose}
    >
      <div
        className="relative bg-white rounded-2xl w-full max-w-lg mx-4 max-h-[90vh] overflow-y-auto"
        onClick={e => e.stopPropagation()}
      >
        {/* close button */}
        <button
          onClick={onClose}
          className="absolute top-3 right-3 z-10 bg-gray-100 hover:bg-gray-200 rounded-full w-8 h-8 flex items-center justify-center text-gray-600 text-lg"
        >✕</button>

        {/* product image */}
        <div className="bg-gray-50 h-56 flex items-center justify-center rounded-t-2xl overflow-hidden">
          {isUrl && !imgError ? (
            <img
              src={product.image}
              alt={product.name}
              onError={() => setImgError(true)}
              className="h-full w-full object-contain p-4"
            />
          ) : (
            <span className="text-9xl">{product.image}</span>
          )}
        </div>

        {/* product info */}
        <div className="p-6">
          {product.badge && <div className="mb-2"><Badge label={product.badge} /></div>}

          <h2 className="text-xl font-bold text-gray-900 leading-snug mb-2">
            {product.name}
          </h2>

          <div className="flex items-center gap-2 mb-3">
            <Stars rating={product.rating} size="text-base" />
            <span className="text-blue-600 text-sm">{product.reviews.toLocaleString()} reviews</span>
          </div>

          <p className="text-gray-500 text-sm leading-relaxed mb-4">
            {product.description}
          </p>

          {/* price */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="text-3xl font-extrabold text-red-700">${product.price.toFixed(2)}</span>
            <span className="text-base text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
            <span className="text-sm text-green-600 font-bold">Save {discount}%</span>
          </div>

          {/* quantity picker */}
          <div className="flex items-center gap-3 mb-5">
            <span className="text-sm font-medium text-gray-700">Quantity:</span>
            <div className="flex items-center gap-2 border border-gray-300 rounded-lg px-3 py-1">
              <button onClick={() => setQty(q => Math.max(1, q - 1))} className="text-lg text-gray-600 w-5">−</button>
              <span className="min-w-[24px] text-center font-semibold">{qty}</span>
              <button onClick={() => setQty(q => q + 1)} className="text-lg text-gray-600 w-5">+</button>
            </div>
          </div>

          {/* action buttons */}
          <div className="flex gap-3">
            <button
              disabled={!product.inStock}
              onClick={handleAddToCart}
              className={`flex-1 py-3 rounded-xl font-bold text-base transition-colors
                ${product.inStock
                  ? 'bg-yellow-400 hover:bg-yellow-500 text-gray-900'
                  : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </button>

            <button
              onClick={handleWishlist}
              className={`px-4 rounded-xl text-xl transition-colors
                ${isWishlisted ? 'bg-red-100 text-red-500' : 'bg-gray-100 text-gray-500 hover:bg-red-50'}`}
            >
              {isWishlisted ? '♥' : '♡'}
            </button>
          </div>

          {/* trust info */}
          <div className="mt-5 grid grid-cols-3 gap-2 text-center">
            {['Free delivery over $35', '30-day returns', 'Secure checkout'].map(f => (
              <div key={f} className="text-xs text-gray-400 leading-snug">✓ {f}</div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProductModal
