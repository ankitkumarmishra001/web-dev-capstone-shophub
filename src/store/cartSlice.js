// ─────────────────────────────────────────────────────────────────────────────
//  cartSlice.js  –  Redux Toolkit slice for the shopping cart
//
//  A "slice" bundles together:
//    • the initial state
//    • the reducer functions (actions)
//  Redux Toolkit auto-generates the action creators, so we just export them.
// ─────────────────────────────────────────────────────────────────────────────

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [],   // each item: { id, name, price, image, qty, ... }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {

    // add product to cart – if it's already there, just bump the qty
    addToCart(state, action) {
      const product = action.payload
      const existing = state.items.find(i => i.id === product.id)

      if (existing) {
        existing.qty += 1
      } else {
        state.items.push({ ...product, qty: 1 })
      }
    },

    // increase or decrease qty; remove the item if qty drops below 1
    updateQty(state, action) {
      const { id, qty } = action.payload

      if (qty < 1) {
        state.items = state.items.filter(i => i.id !== id)
      } else {
        const item = state.items.find(i => i.id === id)
        if (item) item.qty = qty
      }
    },

    // completely remove an item from the cart
    removeFromCart(state, action) {
      state.items = state.items.filter(i => i.id !== action.payload)
    },

    // empty the whole cart (e.g. after checkout)
    clearCart(state) {
      state.items = []
    },
  },
})

export const { addToCart, updateQty, removeFromCart, clearCart } = cartSlice.actions
export default cartSlice.reducer
