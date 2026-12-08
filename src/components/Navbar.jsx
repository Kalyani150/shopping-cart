import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { useSelector } from 'react-redux'
import { House, Menu, ShoppingBag, ShoppingCart, X } from 'lucide-react'
import { selectCartCount } from '../features/cart/cartSlice.js'
import SearchBar from './SearchBar.jsx'

function CartBadge({ count, className = '' }) {
  if (count === 0) return null
  return (
    <span
      key={count}
      className={`animate-badge-pop flex h-5 min-w-5 items-center justify-center rounded-full bg-rose-500 px-1 text-xs font-bold text-white ${className}`}
    >
      {count}
    </span>
  )
}

function Navbar() {
  // Total quantity across all cart items (e.g. 2 + 3 = 5), read from Redux.
  const count = useSelector(selectCartCount)
  const { pathname } = useLocation()
  // Mobile menu open/closed is pure UI state, not cart data.
  const [menuOpen, setMenuOpen] = useState(false)

  const links = [
    { to: '/', label: 'Home', icon: House, active: pathname === '/' },
    { to: '/cart', label: 'Cart', icon: ShoppingCart, active: pathname === '/cart' },
  ]

  const scrollTopIfHome = (label) => {
    if (label === 'Home') window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const linkClass = (active) =>
    `flex items-center gap-2 rounded-lg px-3 py-2 text-sm font-medium transition-colors ${
      active ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-50 hover:text-indigo-700'
    }`

  return (
    <header className="sticky top-0 z-20 border-b border-slate-200 bg-white/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="flex shrink-0 items-center gap-2 text-xl font-bold tracking-tight text-indigo-600"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-indigo-600 text-white">
            <ShoppingBag className="h-5 w-5" aria-hidden="true" />
          </span>
          <span>
            Shop<span className="text-slate-800">Cart</span>
          </span>
        </Link>

        <SearchBar className="hidden max-w-xl flex-1 lg:flex" />

        {/* Desktop / tablet links */}
        <div className="hidden shrink-0 items-center gap-1 md:flex">
          {links.map(({ to, label, icon: Icon, active }) => (
            <Link
              key={label}
              to={to}
              onClick={() => scrollTopIfHome(label)}
              className={linkClass(active)}
              aria-label={label === 'Cart' ? `Cart, ${count} items` : undefined}
            >
              <span className="relative">
                <Icon className="h-5 w-5" aria-hidden="true" />
                {label === 'Cart' && <CartBadge count={count} className="absolute -right-3 -top-2.5" />}
              </span>
              <span>{label}</span>
            </Link>
          ))}
        </div>

        {/* Mobile: cart shortcut + menu button */}
        <div className="flex items-center gap-1 md:hidden">
          <Link
            to="/cart"
            onClick={() => setMenuOpen(false)}
            className="relative rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label={`Cart, ${count} items`}
          >
            <ShoppingCart className="h-6 w-6" aria-hidden="true" />
            <CartBadge count={count} className="absolute -right-0.5 -top-0.5" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-lg p-2 text-slate-700 hover:bg-slate-100"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Search row for tablet and mobile */}
      <div className="px-4 pb-3 sm:px-6 lg:hidden">
        <SearchBar />
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-3 md:hidden">
          {links.map(({ to, label, icon: Icon, active }) => (
            <Link key={label} to={to} onClick={() => {
                setMenuOpen(false)
                scrollTopIfHome(label)
              }}
              className={linkClass(active)}>
              <Icon className="h-5 w-5" aria-hidden="true" />
              <span className="flex-1">{label}</span>
              {label === 'Cart' && <CartBadge count={count} />}
            </Link>
          ))}
        </div>
      )}
    </header>
  )
}

export default Navbar
