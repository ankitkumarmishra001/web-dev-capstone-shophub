// CartDrawer.jsx  –  slide-in cart panel from the right side
//
// Reads cart state from Redux and dispatches updateQty / removeFromCart

import { useSelector, useDispatch } from 'react-redux'
import { updateQty, removeFromCart } from '../store/cartSlice'

function CartDrawer({ onClose }) {
  const dispatch = useDispatch()
  const items    = useSelector(s => s.cart.items)

  // total item count (sum of all qtys)
  const totalItems = items.reduce((sum, i) => sum + i.qty, 0)

  // cart subtotal
  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0)

  return (
    // full-screen overlay
    <div className="fixed inset-0 z-40 flex">

      {/* dark backdrop – click to close */}
      <div
        className="flex-1 bg-black/40"
        onClick={onClose}
      />

      {/* the actual drawer panel */}
      <div className="w-80 sm:w-96 bg-white flex flex-col overflow-hidden animate-slideRight">

        {/* header */}
        <div className="px-6 py-4 border-b border-gray-200 flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-900">
            Shopping Cart ({totalItems})
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700 text-xl"
          >✕</button>
        </div>

        {/* items list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-4">

          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-16 text-gray-400">
              <span className="text-5xl mb-3">🛒</span>
              <p className="text-sm">Your cart is empty</p>
            </div>
          ) : (
            items.map(item => (
              <div key={item.id} className="flex gap-3 border-b border-gray-100 pb-4">

                {/* emoji image */}
                <div className="w-14 h-14 bg-gray-50 rounded-lg flex items-center justify-center text-3xl flex-shrink-0">
                  {item.image}
                </div>

                {/* item info */}
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-800 leading-snug mb-1">
                    {item.name}
                  </p>
                  <p className="text-sm font-bold text-red-700 mb-2">
                    ${(item.price * item.qty).toFixed(2)}
                  </p>

                  {/* qty controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty - 1 }))}
                      className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                    >−</button>

                    <span className="text-sm font-semibold w-4 text-center">{item.qty}</span>

                    <button
                      onClick={() => dispatch(updateQty({ id: item.id, qty: item.qty + 1 }))}
                      className="w-6 h-6 rounded border border-gray-300 flex items-center justify-center text-gray-600 hover:bg-gray-100"
                    >+</button>

                    <button
                      onClick={() => dispatch(removeFromCart(item.id))}
                      className="ml-1 text-xs text-red-500 hover:underline"
                    >Remove</button>
                  </div>
                </div>

              </div>
            ))
          )}

        </div>

        {/* footer with subtotal + checkout */}
        {items.length > 0 && (
          <div className="px-6 py-4 border-t border-gray-200">
            <div className="flex justify-between mb-4">
              <span className="font-semibold text-gray-700">Subtotal</span>
              <span className="font-bold text-xl text-gray-900">${subtotal.toFixed(2)}</span>
            </div>
            <button className="w-full py-3 bg-yellow-400 hover:bg-yellow-500 rounded-xl font-bold text-gray-900 transition-colors mb-2">
              Proceed to Checkout
            </button>
            <button
              onClick={onClose}
              className="w-full py-2.5 border border-gray-300 rounded-xl font-medium text-sm text-gray-600 hover:bg-gray-50 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}

      </div>
    </div>
  )
}

export default CartDrawer
