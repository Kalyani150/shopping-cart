import { Link } from 'react-router-dom'
import { ArrowRight, Trash2 } from 'lucide-react'
import { useDispatch, useSelector } from 'react-redux'
import {
  clearCart,
  selectCartCount,
  selectCartMrpTotal,
  selectCartTotal,
} from '../features/cart/cartSlice.js'
import { formatPrice } from '../utils/format.js'

function CartSummary() {
  const dispatch = useDispatch()
  const count = useSelector(selectCartCount)
  const total = useSelector(selectCartTotal)
  const mrpTotal = useSelector(selectCartMrpTotal)
  const savings = mrpTotal - total

  return (
    <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-24">
      <h2 className="text-lg font-semibold text-slate-900">Order Summary</h2>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex justify-between">
          <dt className="text-slate-500">Total items</dt>
          <dd className="font-medium">{count}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-slate-500">Price (MRP)</dt>
          <dd className="font-medium">{formatPrice(mrpTotal)}</dd>
        </div>
        {savings > 0 && (
          <div className="flex justify-between">
            <dt className="text-slate-500">Discount</dt>
            <dd className="font-medium text-emerald-600">−{formatPrice(savings)}</dd>
          </div>
        )}
        <div className="flex justify-between">
          <dt className="text-slate-500">Shipping</dt>
          <dd className="font-medium text-emerald-600">Free</dd>
        </div>
        <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
          <dt className="font-semibold">Grand total</dt>
          <dd className="font-bold text-slate-900">{formatPrice(total)}</dd>
        </div>
      </dl>
      {savings > 0 && (
        <p className="mt-4 rounded-lg bg-emerald-50 px-3 py-2 text-sm font-medium text-emerald-700">
          You save {formatPrice(savings)} on this order 🎉
        </p>
      )}
      <Link
        to="/checkout"
        className="mt-6 flex w-full items-center justify-center gap-2 rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
      >
        Proceed to Checkout
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </Link>
      <button
        type="button"
        onClick={() => dispatch(clearCart())}
        className="mt-2 flex w-full items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium text-slate-500 transition hover:bg-slate-100"
      >
        <Trash2 className="h-4 w-4" aria-hidden="true" />
        Clear cart
      </button>
    </aside>
  )
}

export default CartSummary
