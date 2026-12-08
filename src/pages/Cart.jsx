import { Link } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { ArrowLeft, ShoppingBag } from 'lucide-react'
import { selectCartCount, selectCartItems } from '../features/cart/cartSlice.js'
import CartItem from '../components/CartItem.jsx'
import CartSummary from '../components/CartSummary.jsx'

function Cart() {
  const items = useSelector(selectCartItems)
  const totalItems = useSelector(selectCartCount)

  if (items.length === 0) {
    return (
      <section className="mx-auto flex max-w-md flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
        <span className="flex h-20 w-20 items-center justify-center rounded-full bg-indigo-50 text-indigo-500">
          <ShoppingBag className="h-10 w-10" aria-hidden="true" />
        </span>
        <h1 className="mt-5 text-2xl font-bold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-500">Looks like you haven't added anything yet.</p>
        <Link
          to="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Continue Shopping
        </Link>
      </section>
    )
  }

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Shopping Cart</h1>
          <p className="mt-1 text-sm text-slate-500">
            {totalItems} {totalItems === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>
        <Link
          to="/"
          className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Continue Shopping
        </Link>
      </div>
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <ul className="divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white shadow-sm lg:col-span-2">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </ul>
        <CartSummary />
      </div>
    </section>
  )
}

export default Cart
