// WishlistPage.jsx  –  shows all products the user has saved to their wishlist
//
// We read the wishlist IDs from Redux, then look up the full product data
// from our PRODUCTS array. This avoids storing duplicate data in the store.

import { useSelector } from 'react-redux'
import { PRODUCTS } from '../data/products'
import ProductCard from '../components/ProductCard'

function WishlistPage({ showToast }) {
  const wishlistIds = useSelector(s => s.wishlist.ids)

  // get the full product objects for each saved ID
  const savedProducts = PRODUCTS.filter(p => wishlistIds.includes(p.id))

  return (
    <div className="max-w-6xl mx-auto px-4 py-6">

      <h2 className="text-2xl font-bold text-gray-900 mb-6">
        My Wishlist ({savedProducts.length})
      </h2>

      {savedProducts.length === 0 ? (
        // empty state
        <div className="flex flex-col items-center py-20 text-gray-400">
          <span className="text-6xl mb-4">♡</span>
          <p className="text-lg font-semibold text-gray-500 mb-1">Your wishlist is empty</p>
          <p className="text-sm">Browse products and hit the heart icon to save your favourites.</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {savedProducts.map(product => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={true}
              onViewProduct={() => {}}   // no modal on the wishlist page (keep it simple)
              showToast={showToast}
            />
          ))}
        </div>
      )}

    </div>
  )
}

export default WishlistPage
