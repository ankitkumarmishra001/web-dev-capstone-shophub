// Navbar.jsx  –  sticky top navigation bar
//
// Contains: logo, search bar with category dropdown, dark mode toggle,
//           account, wishlist and cart icon buttons.
// Also has the secondary category navigation strip below the main bar.

import { useSelector } from 'react-redux'
import { Link, useNavigate } from 'react-router-dom'
import { CATEGORIES } from '../data/products'

function Navbar({
  darkMode,
  onToggleDark,
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  onCartOpen,
}) {
  const navigate    = useNavigate()
  const cartItems   = useSelector(s => s.cart.items)
  const wishlistIds = useSelector(s => s.wishlist.ids)

  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0)

  return (
    <header className="sticky top-0 z-30">

      {/* ── Main bar ─────────────────────────────────────────── */}
      <div className="bg-[#131921] px-4 py-3 flex items-center gap-3">

        {/* Logo */}
        <Link to="/" className="flex-shrink-0 text-xl font-black tracking-tight">
          <span className="text-yellow-400">shop</span>
          <span className="text-white">Hub</span>
        </Link>

        {/* Search bar */}
        <div className="flex flex-1 max-w-2xl">
          {/* category filter inside the search bar */}
          <select
            value={selectedCategory}
            onChange={e => onCategoryChange(e.target.value)}
            className="px-2 py-2 text-xs text-gray-700 bg-gray-300 rounded-l-lg border-none outline-none cursor-pointer"
          >
            {CATEGORIES.map(c => <option key={c}>{c}</option>)}
          </select>

          <input
            type="text"
            placeholder="Search products..."
            value={searchQuery}
            onChange={e => { onSearchChange(e.target.value); navigate('/') }}
            onFocus={() => navigate('/')}
            className="flex-1 px-4 py-2 text-sm outline-none border-none"
          />

          <button className="px-4 py-2 bg-yellow-400 rounded-r-lg text-base hover:bg-yellow-500 transition-colors">
            🔍
          </button>
        </div>

        {/* Right-side action icons */}
        <div className="flex items-center gap-1 ml-auto">

          {/* dark mode toggle */}
          <button
            onClick={onToggleDark}
            className="text-white px-2 py-1.5 rounded-lg hover:bg-white/10 text-lg"
          >
            {darkMode ? '☀️' : '🌙'}
          </button>

          {/* account */}
          <Link to="/profile" className="text-white px-2 py-1 rounded-lg hover:bg-white/10 flex flex-col items-center leading-tight">
            <span className="text-lg">👤</span>
            <span className="text-[10px] opacity-75">Account</span>
          </Link>

          {/* wishlist */}
          <Link to="/wishlist" className="relative text-white px-2 py-1 rounded-lg hover:bg-white/10 flex flex-col items-center leading-tight">
            <span className="text-lg">♥</span>
            <span className="text-[10px] opacity-75">Wishlist</span>
            {wishlistIds.length > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-red-500 text-white text-[9px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {wishlistIds.length}
              </span>
            )}
          </Link>

          {/* cart */}
          <button
            onClick={onCartOpen}
            className="relative text-white px-2 py-1 rounded-lg hover:bg-white/10 flex flex-col items-center leading-tight"
          >
            <span className="text-lg">🛒</span>
            <span className="text-[10px] opacity-75">Cart</span>
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 bg-yellow-400 text-gray-900 text-[9px] font-black w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>

        </div>
      </div>

      {/* ── Category nav strip ───────────────────────────────── */}
      <div className="bg-[#232F3E] overflow-x-auto">
        <div className="flex px-4">
          {CATEGORIES.map(cat => (
            <button
              key={cat}
              onClick={() => { onCategoryChange(cat); navigate('/') }}
              className={`
                px-3.5 py-2.5 text-xs whitespace-nowrap transition-colors border-b-2
                ${selectedCategory === cat
                  ? 'text-yellow-400 border-yellow-400 font-bold'
                  : 'text-gray-300 border-transparent hover:text-white'}
              `}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

    </header>
  )
}

export default Navbar
