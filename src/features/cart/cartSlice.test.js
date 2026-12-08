import { beforeEach, describe, expect, it } from 'vitest'
import { configureStore } from '@reduxjs/toolkit'
import cartReducer, {
  addToCart,
  clearCart,
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
  selectCartCount,
  selectCartItems,
  selectCartTotal,
} from './cartSlice.js'
import products from '../../data/products.js'

const headphones = { id: 1, name: 'Headphones', price: 1999, image: 'h.jpg' }
const watch = { id: 4, name: 'Smart Watch', price: 3499, image: 'w.jpg' }

let store
const items = () => selectCartItems(store.getState())
const count = () => selectCartCount(store.getState())
const total = () => selectCartTotal(store.getState())

beforeEach(() => {
  store = configureStore({ reducer: { cart: cartReducer } })
})

describe('product data', () => {
  it('has at least 8 products with unique ids and all required fields', () => {
    expect(products.length).toBeGreaterThanOrEqual(8)
    expect(new Set(products.map((p) => p.id)).size).toBe(products.length)
    for (const p of products) {
      expect(p).toEqual(
        expect.objectContaining({
          id: expect.any(Number),
          name: expect.any(String),
          image: expect.any(String),
          price: expect.any(Number),
          description: expect.any(String),
        }),
      )
    }
  })
})

describe('cart slice', () => {
  it('starts empty', () => {
    expect(items()).toEqual([])
    expect(count()).toBe(0)
    expect(total()).toBe(0)
  })

  it('adds a product to the cart with quantity 1', () => {
    store.dispatch(addToCart(headphones))
    expect(items()).toEqual([{ ...headphones, quantity: 1 }])
  })

  it('increases quantity instead of creating duplicates when added again', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(addToCart(headphones))
    expect(items()).toHaveLength(1)
    expect(items()[0].quantity).toBe(2)
  })

  it('increases quantity by one', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(increaseQuantity(headphones.id))
    expect(items()[0].quantity).toBe(2)
  })

  it('decreases quantity by one', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(increaseQuantity(headphones.id))
    store.dispatch(decreaseQuantity(headphones.id))
    expect(items()[0].quantity).toBe(1)
  })

  it('never lets quantity go below 1', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(decreaseQuantity(headphones.id))
    store.dispatch(decreaseQuantity(headphones.id))
    expect(items()).toHaveLength(1)
    expect(items()[0].quantity).toBe(1)
  })

  it('removes a product completely', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(increaseQuantity(headphones.id))
    store.dispatch(addToCart(watch))
    store.dispatch(removeFromCart(headphones.id))
    expect(items().map((i) => i.id)).toEqual([watch.id])
  })

  it('counts total quantity, not unique products (2 + 3 = 5)', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(addToCart(headphones))
    for (let i = 0; i < 3; i++) store.dispatch(addToCart(watch))
    expect(items()).toHaveLength(2)
    expect(count()).toBe(5)
  })

  it('recalculates the total price whenever the cart changes', () => {
    store.dispatch(addToCart(headphones)) // 1999
    expect(total()).toBe(1999)
    store.dispatch(addToCart(watch)) // + 3499
    expect(total()).toBe(5498)
    store.dispatch(increaseQuantity(watch.id)) // + 3499
    expect(total()).toBe(8997)
    store.dispatch(decreaseQuantity(watch.id)) // - 3499
    expect(total()).toBe(5498)
    store.dispatch(removeFromCart(headphones.id)) // - 1999
    expect(total()).toBe(3499)
  })

  it('returns to an empty cart after removing every product', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(addToCart(watch))
    store.dispatch(removeFromCart(headphones.id))
    store.dispatch(removeFromCart(watch.id))
    expect(items()).toEqual([])
    expect(count()).toBe(0)
    expect(total()).toBe(0)
  })

  it('clearCart empties the cart', () => {
    store.dispatch(addToCart(headphones))
    store.dispatch(addToCart(watch))
    store.dispatch(clearCart())
    expect(items()).toEqual([])
  })
})
