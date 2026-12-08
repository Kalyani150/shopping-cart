import { createSlice } from '@reduxjs/toolkit'

const initialState = {
  items: [], // { id, name, price, image, description, quantity }
}

const cartSlice = createSlice({
  name: 'cart',
  initialState,
  reducers: {
    // Requirement #8: no duplicate entries — bump quantity if already in cart.
    addToCart(state, action) {
      const product = action.payload
      const existing = state.items.find((item) => item.id === product.id)
      if (existing) {
        existing.quantity += 1
      } else {
        state.items.push({ ...product, quantity: 1 })
      }
    },
    removeFromCart(state, action) {
      state.items = state.items.filter((item) => item.id !== action.payload)
    },
    increaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload)
      if (item) item.quantity += 1
    },
    // Quantity never drops below 1; removal is done explicitly with removeFromCart.
    decreaseQuantity(state, action) {
      const item = state.items.find((item) => item.id === action.payload)
      if (item && item.quantity > 1) item.quantity -= 1
    },
    clearCart(state) {
      state.items = []
    },
  },
})

export const {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} = cartSlice.actions

// Selectors — totals are derived from items, never stored.
export const selectCartItems = (state) => state.cart.items
export const selectCartCount = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.quantity, 0)
export const selectCartTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + item.price * item.quantity, 0)
// Total at original price (MRP); falls back to price if no MRP.
export const selectCartMrpTotal = (state) =>
  state.cart.items.reduce((sum, item) => sum + (item.mrp ?? item.price) * item.quantity, 0)
export const selectQuantityById = (id) => (state) =>
  state.cart.items.find((item) => item.id === id)?.quantity ?? 0

export default cartSlice.reducer
