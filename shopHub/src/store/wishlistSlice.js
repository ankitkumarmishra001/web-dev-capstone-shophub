// ─────────────────────────────────────────────────────────────────────────────
//  wishlistSlice.js  –  Redux Toolkit slice for the wishlist
//
//  We only store product IDs in the wishlist. The full product data is looked
//  up from the PRODUCTS array whenever we need to display the wishlist page.
// ─────────────────────────────────────────────────────────────────────────────

import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  ids: [],   // array of product IDs that the user has wishlisted
}

const wishlistSlice = createSlice({
  name: 'wishlist',
  initialState,
  reducers: {

    // if the product is already wishlisted → remove it (toggle off)
    // otherwise → add its ID (toggle on)
    toggleWishlist(state, action) {
      const id = action.payload
      if (state.ids.includes(id)) {
        state.ids = state.ids.filter(x => x !== id)
      } else {
        state.ids.push(id)
      }
    },
  },
})

export const { toggleWishlist } = wishlistSlice.actions
export default wishlistSlice.reducer
