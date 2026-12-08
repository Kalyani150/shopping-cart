import { configureStore } from '@reduxjs/toolkit'
import cartReducer from '../features/cart/cartSlice.js'

// The cart still lives in Redux. localStorage only keeps a copy so the cart
// survives a page reload: it is loaded once at startup and saved on changes.
const STORAGE_KEY = 'shopcart:cart'

function loadCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY))
    const valid =
      Array.isArray(saved?.items) &&
      saved.items.every(
        (i) => i && i.id != null && typeof i.price === 'number' && Number.isInteger(i.quantity) && i.quantity >= 1,
      )
    return valid ? { items: saved.items } : undefined
  } catch {
    return undefined // missing, corrupt or blocked storage → start with an empty cart
  }
}

function saveCart(cart) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cart))
  } catch {
    // storage full or blocked (e.g. some private modes): the cart keeps working, just not persisted
  }
}

const savedCart = loadCart()

export const store = configureStore({
  reducer: {
    cart: cartReducer,
  },
  preloadedState: savedCart ? { cart: savedCart } : undefined,
})

// Save only when the cart actually changes (Redux returns a new object on change).
let lastCart = store.getState().cart
store.subscribe(() => {
  const { cart } = store.getState()
  if (cart !== lastCart) {
    lastCart = cart
    saveCart(cart)
  }
})
