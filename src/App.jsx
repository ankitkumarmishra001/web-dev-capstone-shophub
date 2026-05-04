// App.jsx  –  root component
//
// Responsibilities:
//   • sets up React Router routes
//   • owns the search/category state (shared between Navbar and HomePage)
//   • manages dark mode toggle
//   • renders the Cart Drawer + Toast when needed

import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'

import Navbar     from './components/Navbar'
import CartDrawer from './components/CartDrawer'
import Footer     from './components/Footer'
import Toast      from './components/Toast'

import HomePage    from './pages/HomePage'
import WishlistPage from './pages/WishlistPage'
import ProfilePage  from './pages/ProfilePage'

import { useToast } from './hooks/useToast'

function App() {
  // ── state ──────────────────────────────────────────────────────────────────
  const [darkMode,         setDarkMode]         = useState(false)
  const [cartOpen,         setCartOpen]          = useState(false)
  const [searchQuery,      setSearchQuery]       = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')

  // custom hook handles the toast message + auto-hide timer
  const { message: toastMsg, showToast } = useToast()

  // toggle dark mode by adding/removing a class on <html>
  function handleToggleDark() {
    setDarkMode(prev => {
      const next = !prev
      document.documentElement.classList.toggle('dark', next)
      return next
    })
  }

  return (
    // min-h-screen so the footer always sticks to the bottom
    <div className={`min-h-screen ${darkMode ? 'bg-gray-900 text-gray-100' : 'bg-gray-50 text-gray-900'} transition-colors`}>

      {/* ── Navigation ── */}
      <Navbar
        darkMode={darkMode}
        onToggleDark={handleToggleDark}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        onCartOpen={() => setCartOpen(true)}
      />

      {/* ── Page routes ── */}
      <Routes>
        <Route
          path="/"
          element={
            <HomePage
              searchQuery={searchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              showToast={showToast}
            />
          }
        />
        <Route path="/wishlist" element={<WishlistPage showToast={showToast} />} />
        <Route path="/profile"  element={<ProfilePage />} />
      </Routes>

      {/* ── Footer ── */}
      <Footer />

      {/* ── Cart drawer (slides in from the right) ── */}
      {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}

      {/* ── Toast notification ── */}
      {toastMsg && <Toast message={toastMsg} />}

    </div>
  )
}

export default App
