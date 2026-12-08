import { useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import { ArrowLeft, Banknote, ChevronDown, ShieldCheck, Smartphone } from 'lucide-react'
import {
  clearCart,
  selectCartCount,
  selectCartItems,
  selectCartMrpTotal,
  selectCartTotal,
} from '../features/cart/cartSlice.js'
import { ALL_STATES, STATES, UNION_TERRITORIES } from '../data/indianStates.js'
import { fallbackImage, formatPrice } from '../utils/format.js'

const emptyForm = {
  name: '',
  phone: '',
  address: '',
  city: '',
  state: '',
  pincode: '',
  payment: 'cod',
}

const paymentOptions = [
  { value: 'cod', label: 'Cash on Delivery', hint: 'Pay with cash when your order arrives', icon: Banknote },
  { value: 'upi', label: 'UPI on Delivery', hint: 'Scan and pay with any UPI app at your door', icon: Smartphone },
]

// Letters in any language (e.g. Hindi names) plus their combining marks.
const LETTERS = '\\p{L}\\p{M}'

// Keep only one space between words and no space at the start.
const tidySpaces = (s) => s.replace(/^\s+/, '').replace(/\s{2,}/g, ' ')

// Digits only. A paste like "+91 98765 43210" keeps the last `max` digits;
// typing past the limit is simply ignored.
const digitsOnly = (max) => (value, prev) => {
  const digits = value.replace(/\D/g, '')
  const pasted = value.length - prev.length > 1
  return digits.length > max && pasted ? digits.slice(-max) : digits.slice(0, max)
}

// Per-field input rules: what to keep, and the hint shown when something is blocked.
const inputRules = {
  name: {
    clean: (v) => tidySpaces(v.replace(new RegExp(`[^${LETTERS}\\s.'-]`, 'gu'), '')),
    hint: "Only letters, spaces and . ' - are allowed",
  },
  phone: { clean: digitsOnly(10), hint: 'Only numbers are allowed (10 digits)' },
  city: {
    clean: (v) => tidySpaces(v.replace(new RegExp(`[^${LETTERS}\\s]`, 'gu'), '')),
    hint: 'Only letters and spaces are allowed',
  },
  pincode: { clean: digitsOnly(6), hint: 'Only numbers are allowed (6 digits)' },
}

const hasLetters = (s, n) => (s.match(new RegExp(`[${LETTERS}]`, 'gu')) ?? []).length >= n

function validate(form) {
  const errors = {}
  if (!hasLetters(form.name, 2)) errors.name = 'Please enter your full name'
  if (!/^\d{10}$/.test(form.phone)) errors.phone = 'Enter a valid 10-digit mobile number'
  else if (!/^[6-9]/.test(form.phone)) errors.phone = 'Mobile number should start with 6, 7, 8 or 9'
  if (form.address.trim().length < 10) errors.address = 'Please enter your full address'
  if (!hasLetters(form.city, 2)) errors.city = 'Please enter a valid city'
  if (!ALL_STATES.includes(form.state)) errors.state = 'Please select your state'
  if (!/^\d{6}$/.test(form.pincode)) errors.pincode = 'Enter a valid 6-digit pincode'
  else if (form.pincode.startsWith('0')) errors.pincode = 'Pincode cannot start with 0'
  return errors
}

function Field({ label, name, value, error, onChange, className = '', ...props }) {
  return (
    <label className={`block ${className}`}>
      <span className="text-sm font-medium text-slate-700">{label}</span>
      <input
        name={name}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        className={`mt-1 w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 outline-none transition focus:ring-2 ${
          error
            ? 'border-rose-400 focus:ring-rose-200'
            : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
        }`}
        {...props}
      />
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  )
}

function StateSelect({ value, error, onChange }) {
  return (
    <label className="block">
      <span className="text-sm font-medium text-slate-700">State</span>
      <span className="relative mt-1 block">
        <select
          name="state"
          value={value}
          onChange={onChange}
          aria-invalid={Boolean(error)}
          autoComplete="address-level1"
          className={`w-full appearance-none rounded-lg border bg-white py-2.5 pl-3 pr-10 text-sm outline-none transition focus:ring-2 ${
            value ? 'text-slate-800' : 'text-slate-400'
          } ${
            error
              ? 'border-rose-400 focus:ring-rose-200'
              : 'border-slate-300 focus:border-indigo-500 focus:ring-indigo-100'
          }`}
        >
          <option value="" disabled>
            Select state
          </option>
          <optgroup label="States">
            {STATES.map((s) => (
              <option key={s} value={s} className="text-slate-800">
                {s}
              </option>
            ))}
          </optgroup>
          <optgroup label="Union Territories">
            {UNION_TERRITORIES.map((s) => (
              <option key={s} value={s} className="text-slate-800">
                {s}
              </option>
            ))}
          </optgroup>
        </select>
        <ChevronDown
          className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
      </span>
      {error && <span className="mt-1 block text-xs text-rose-600">{error}</span>}
    </label>
  )
}

function CheckoutPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const items = useSelector(selectCartItems)
  const count = useSelector(selectCartCount)
  const total = useSelector(selectCartTotal)
  const mrpTotal = useSelector(selectCartMrpTotal)
  const savings = mrpTotal - total

  // The form is page-local UI state; the cart itself stays in Redux.
  const [form, setForm] = useState(emptyForm)
  const [errors, setErrors] = useState({})

  if (items.length === 0) return <Navigate to="/cart" replace />

  const handleChange = (e) => {
    const { name, value } = e.target
    const rule = inputRules[name]
    const cleaned = rule ? rule.clean(value, form[name]) : value
    setForm((f) => ({ ...f, [name]: cleaned }))
    // Blocked characters → show the hint; valid input → clear any message.
    // (extra spaces are tidied silently and don't count as "blocked")
    const blocked = Boolean(rule) && cleaned !== tidySpaces(value)
    setErrors((errs) => ({ ...errs, [name]: blocked ? rule.hint : undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return

    const now = new Date()
    const delivery = new Date(now)
    delivery.setDate(now.getDate() + 4)

    const order = {
      id: `OD${now.getTime().toString().slice(-8)}`,
      deliveryText: delivery.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
      }),
      items,
      count,
      total,
      savings,
      address: Object.fromEntries(Object.entries(form).map(([k, v]) => [k, v.trim()])),
      paymentLabel: paymentOptions.find((p) => p.value === form.payment).label,
    }
    // Navigate first so this page's "empty cart → /cart" redirect doesn't fire.
    navigate('/order-success', { replace: true, state: { order } })
    dispatch(clearCart())
  }

  return (
    <section>
      <div className="mb-8 flex flex-wrap items-end justify-between gap-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">Checkout</h1>
        <Link to="/cart" className="inline-flex items-center gap-1 text-sm font-medium text-indigo-600 hover:underline">
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to cart
        </Link>
      </div>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-2">
          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">1</span>
              Delivery address
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <Field label="Full name" name="name" value={form.name} error={errors.name} onChange={handleChange} autoComplete="name" autoCapitalize="words" maxLength={50} />
              <Field label="Mobile number" name="phone" value={form.phone} error={errors.phone} onChange={handleChange} type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile number" />
              <Field label="Address (house no, street, area)" name="address" value={form.address} error={errors.address} onChange={handleChange} className="sm:col-span-2" autoComplete="street-address" maxLength={150} />
              <Field label="City" name="city" value={form.city} error={errors.city} onChange={handleChange} autoComplete="address-level2" autoCapitalize="words" maxLength={40} />
              <StateSelect value={form.state} error={errors.state} onChange={handleChange} />
              <Field label="Pincode" name="pincode" value={form.pincode} error={errors.pincode} onChange={handleChange} inputMode="numeric" autoComplete="postal-code" placeholder="6-digit pincode" />
            </div>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6">
            <h2 className="text-lg font-semibold text-slate-900">
              <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-xs text-white">2</span>
              Payment method
            </h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {paymentOptions.map((opt) => (
                <label
                  key={opt.value}
                  className={`flex cursor-pointer items-start gap-3 rounded-xl border p-4 transition ${
                    form.payment === opt.value
                      ? 'border-indigo-500 bg-indigo-50 ring-1 ring-indigo-500'
                      : 'border-slate-200 hover:border-indigo-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={opt.value}
                    checked={form.payment === opt.value}
                    onChange={handleChange}
                    className="mt-1 accent-indigo-600"
                  />
                  <opt.icon className="mt-0.5 h-5 w-5 shrink-0 text-indigo-600" aria-hidden="true" />
                  <span>
                    <span className="block text-sm font-semibold text-slate-900">{opt.label}</span>
                    <span className="block text-xs text-slate-500">{opt.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </div>
        </div>

        <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6 lg:sticky lg:top-24">
          <h2 className="text-lg font-semibold text-slate-900">Your order ({count} {count === 1 ? 'item' : 'items'})</h2>
          <ul className="mt-4 max-h-64 space-y-3 overflow-y-auto pr-1">
            {items.map((item) => (
              <li key={item.id} className="flex items-center gap-3">
                <img
                  src={item.image}
                  alt=""
                  onError={(e) => {
                    e.currentTarget.onerror = null
                    e.currentTarget.src = fallbackImage(item.name)
                  }}
                  className="h-12 w-12 shrink-0 rounded-lg object-cover"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium text-slate-800">{item.name}</p>
                  <p className="text-xs text-slate-500">Qty {item.quantity}</p>
                </div>
                <span className="text-sm font-semibold">{formatPrice(item.price * item.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-slate-500">Price (MRP)</dt>
              <dd>{formatPrice(mrpTotal)}</dd>
            </div>
            {savings > 0 && (
              <div className="flex justify-between">
                <dt className="text-slate-500">Discount</dt>
                <dd className="text-emerald-600">−{formatPrice(savings)}</dd>
              </div>
            )}
            <div className="flex justify-between">
              <dt className="text-slate-500">Shipping</dt>
              <dd className="text-emerald-600">Free</dd>
            </div>
            <div className="flex justify-between border-t border-slate-200 pt-3 text-base">
              <dt className="font-semibold">Total to pay</dt>
              <dd className="font-bold text-slate-900">{formatPrice(total)}</dd>
            </div>
          </dl>
          <button
            type="submit"
            className="mt-6 w-full rounded-lg bg-indigo-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Place Order · {formatPrice(total)}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1 text-xs text-slate-400">
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
            Demo store: no real payment is taken.
          </p>
        </aside>
      </form>
    </section>
  )
}

export default CheckoutPage
