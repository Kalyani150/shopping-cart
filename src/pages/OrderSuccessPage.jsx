import { Link, Navigate, useLocation } from 'react-router-dom'
import { CircleCheck, Phone, Truck } from 'lucide-react'
import { formatPrice } from '../utils/format.js'

function OrderSuccessPage() {
  const order = useLocation().state?.order
  if (!order) return <Navigate to="/" replace />

  const { address, deliveryText } = order

  return (
    <section className="mx-auto max-w-2xl">
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
          <CircleCheck className="h-9 w-9" aria-hidden="true" />
        </div>
        <h1 className="mt-4 text-2xl font-bold text-slate-900 sm:text-3xl">Order placed successfully!</h1>
        <p className="mt-2 text-slate-500">
          Thank you, {address.name.split(' ')[0]}. Your order <span className="font-semibold text-slate-800">#{order.id}</span> is confirmed.
        </p>
        <p className="mt-1 flex items-center justify-center gap-1.5 text-sm font-medium text-emerald-700">
          <Truck className="h-4 w-4" aria-hidden="true" />
          Estimated delivery by {deliveryText}
        </p>

        <div className="mt-8 grid gap-4 text-left sm:grid-cols-2">
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Delivering to</h2>
            <p className="mt-2 text-sm font-semibold text-slate-800">{address.name}</p>
            <p className="text-sm text-slate-600">
              {address.address}, {address.city}, {address.state} – {address.pincode}
            </p>
            <p className="flex items-center gap-1 text-sm text-slate-600">
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {address.phone}
            </p>
          </div>
          <div className="rounded-xl bg-slate-50 p-4">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-400">Payment</h2>
            <p className="mt-2 text-sm font-semibold text-slate-800">{order.paymentLabel}</p>
            <p className="text-sm text-slate-600">
              {order.count} {order.count === 1 ? 'item' : 'items'} · Total {formatPrice(order.total)}
            </p>
            {order.savings > 0 && (
              <p className="text-sm font-medium text-emerald-700">You saved {formatPrice(order.savings)}</p>
            )}
          </div>
        </div>

        <ul className="mt-6 divide-y divide-slate-100 text-left">
          {order.items.map((item) => (
            <li key={item.id} className="flex justify-between py-2 text-sm">
              <span className="text-slate-700">
                {item.name} <span className="text-slate-400">× {item.quantity}</span>
              </span>
              <span className="font-medium">{formatPrice(item.price * item.quantity)}</span>
            </li>
          ))}
        </ul>

        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-indigo-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
        >
          Continue shopping
        </Link>
      </div>
    </section>
  )
}

export default OrderSuccessPage
