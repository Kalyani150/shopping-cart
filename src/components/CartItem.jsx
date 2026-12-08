import { useDispatch } from 'react-redux'
import { Minus, Plus, Trash2 } from 'lucide-react'
import {
  decreaseQuantity,
  increaseQuantity,
  removeFromCart,
} from '../features/cart/cartSlice.js'
import { discountPercent } from '../data/products.js'
import { fallbackImage, formatPrice } from '../utils/format.js'

const qtyBtn =
  'flex h-9 w-9 items-center justify-center text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:text-slate-300 disabled:hover:bg-transparent'

function CartItem({ item }) {
  const dispatch = useDispatch()
  const subtotal = item.price * item.quantity
  const off = discountPercent(item)

  return (
    <li className="flex gap-3 p-3 min-[360px]:gap-4 min-[360px]:p-4 sm:items-center">
      <img
        src={item.image}
        alt={item.name}
        onError={(e) => {
          e.currentTarget.onerror = null
          e.currentTarget.src = fallbackImage(item.name)
        }}
        className="h-20 w-20 shrink-0 rounded-xl object-cover min-[360px]:h-24 min-[360px]:w-24 sm:h-28 sm:w-28"
      />

      <div className="flex min-w-0 flex-1 flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
            {item.category}
          </p>
          <h3 className="font-semibold text-slate-900">{item.name}</h3>
          {/* Groups are kept unbroken so the line wraps cleanly on narrow phones */}
          <p className="mt-0.5 flex flex-wrap gap-x-2 text-sm text-slate-500">
            <span className="whitespace-nowrap">{formatPrice(item.price)} each</span>
            {off > 0 && (
              <span className="whitespace-nowrap">
                <span className="text-slate-400 line-through">{formatPrice(item.mrp)}</span>
                <span className="ml-2 font-semibold text-emerald-600">{off}% off</span>
              </span>
            )}
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 sm:flex-nowrap sm:justify-end sm:gap-5">
          <div className="flex items-center overflow-hidden rounded-lg border border-slate-300">
            <button
              type="button"
              className={qtyBtn}
              onClick={() => dispatch(decreaseQuantity(item.id))}
              disabled={item.quantity <= 1}
              aria-label={`Decrease quantity of ${item.name}`}
              title={item.quantity <= 1 ? 'Use Remove to delete this item' : 'Decrease quantity'}
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-10 text-center font-semibold" aria-live="polite">
              {item.quantity}
            </span>
            <button
              type="button"
              className={qtyBtn}
              onClick={() => dispatch(increaseQuantity(item.id))}
              aria-label={`Increase quantity of ${item.name}`}
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <div className="text-right sm:w-28">
            <p className="text-[11px] uppercase tracking-wider text-slate-400">Subtotal</p>
            <p className="font-bold text-slate-900">{formatPrice(subtotal)}</p>
          </div>

          <button
            type="button"
            onClick={() => dispatch(removeFromCart(item.id))}
            className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-sm font-medium text-rose-600 transition hover:bg-rose-50"
            aria-label={`Remove ${item.name} from cart`}
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Remove
          </button>
        </div>
      </div>
    </li>
  )
}

export default CartItem
