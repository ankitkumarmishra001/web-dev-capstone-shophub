// ─────────────────────────────────────────────────────────────────────────────
//  store.js  –  the root Redux store
//
//  configureStore() from Redux Toolkit automatically:
//    • combines our reducers
//    • sets up Redux DevTools (open browser extension to inspect state)
//    • adds thunk middleware for async actions
// ─────────────────────────────────────────────────────────────────────────────

import { configureStore } from '@reduxjs/toolkit'
import cartReducer     from './cartSlice'
import wishlistReducer from './wishlistSlice'

export const store = configureStore({
  reducer: {
    cart:     cartReducer,
    wishlist: wishlistReducer,
  },
})
