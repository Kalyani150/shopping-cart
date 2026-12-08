import { useEffect, useRef, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Check, ShoppingCart, Star, Truck } from 'lucide-react'
import { addToCart, selectQuantityById } from '../features/cart/cartSlice.js'
import { discountPercent } from '../data/products.js'
import { fallbackImage, formatPrice } from '../utils/format.js'

const badgeColors = {
  Bestseller: 'bg-amber-400 text-amber-950',
  New: 'bg-sky-500 text-white',
  'Deal of the Day': 'bg-rose-500 text-white',
  'Top Rated': 'bg-violet-600 text-white',
}

function Stars({ rating }) {
  return (
    <span className="inline-flex items-center gap-1 rounded-md bg-emerald-600 px-1.5 py-0.5 text-xs font-semibold text-white">
      {rating.toFixed(1)}
      <Star className="h-3 w-3 fill-current" aria-hidden="true" />
    </span>
  )
}

function ProductCard({ product }) {
  const dispatch = useDispatch()
  const inCart = useSelector(selectQuantityById(product.id))
  const off = discountPercent(product)
  // Purely visual "Added ✓" flash; cart data itself lives in Redux.
  const [justAdded, setJustAdded] = useState(false)
  const timer = useRef()

  useEffect(() => () => clearTimeout(timer.current), [])

  const handleAdd = () => {
    dispatch(addToCart(product))
    setJustAdded(true)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setJustAdded(false), 1200)
  }

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:ring-indigo-200">
      <div className="relative aspect-square overflow-hidden bg-slate-100">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(e) => {
            e.currentTarget.onerror = null
            e.currentTarget.src = fallbackImage(product.name)
          }}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 top-0 flex items-start justify-between p-3">
          {product.badge ? (
            <span
              className={`rounded-full px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide shadow ${
                badgeColors[product.badge] ?? 'bg-slate-800 text-white'
              }`}
            >
              {product.badge}
            </span>
          ) : (
            <span />
          )}
          {off > 0 && (
            <span className="rounded-lg bg-rose-600 px-2 py-1 text-xs font-extrabold text-white shadow">
              -{off}%
            </span>
          )}
        </div>
        {inCart > 0 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-white/95 px-2.5 py-1 text-xs font-semibold text-indigo-700 shadow">
            <ShoppingCart className="h-3.5 w-3.5" aria-hidden="true" />
            {inCart} in cart
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-indigo-500">
          {product.category}
        </p>
        <h2 className="mt-1 line-clamp-1 text-base font-semibold text-slate-900">{product.name}</h2>
        <p className="mt-1 line-clamp-2 flex-1 text-sm text-slate-500">{product.description}</p>

        <div className="mt-3 flex items-center gap-2 text-xs text-slate-500">
          <Stars rating={product.rating} />
          <span>({product.reviews.toLocaleString('en-IN')} reviews)</span>
        </div>

        <div className="mt-3 flex flex-wrap items-baseline gap-x-2">
          <span className="text-2xl font-bold text-slate-900">{formatPrice(product.price)}</span>
          {off > 0 && (
            <>
              <span className="text-sm text-slate-400 line-through">{formatPrice(product.mrp)}</span>
              <span className="text-sm font-semibold text-emerald-600">{off}% off</span>
            </>
          )}
        </div>
        {off > 0 && (
          <p className="mt-0.5 text-xs font-medium text-emerald-700">
            You save {formatPrice(product.mrp - product.price)}
          </p>
        )}
        <p className="mt-1 flex items-center gap-1 text-xs text-slate-500">
          <Truck className="h-3.5 w-3.5" aria-hidden="true" />
          Free delivery
        </p>

        <button
          type="button"
          onClick={handleAdd}
          className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition focus:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 focus-visible:ring-offset-2 ${
            justAdded
              ? 'bg-emerald-500'
              : 'bg-gradient-to-r from-indigo-600 to-violet-600 hover:from-indigo-700 hover:to-violet-700 active:scale-[0.98]'
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Added to Cart
            </>
          ) : (
            <>
              <ShoppingCart className="h-4 w-4" aria-hidden="true" />
              Add to Cart
            </>
          )}
        </button>
      </div>
    </article>
  )
}

export default ProductCard
