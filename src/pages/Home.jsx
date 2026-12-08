import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { ArrowRight, RotateCcw, SearchX, ShieldCheck, Sparkles, Truck, X } from 'lucide-react'
import products from '../data/products.js'
import ProductCard from '../components/ProductCard.jsx'
import CategoryBar from '../components/CategoryBar.jsx'

const matches = (product, words) => {
  const text = `${product.name} ${product.category} ${product.description}`.toLowerCase()
  return words.every((w) => text.includes(w))
}

const perks = [
  { icon: Truck, label: 'Free delivery' },
  { icon: ShieldCheck, label: 'Secure checkout' },
  { icon: RotateCcw, label: '7-day easy returns' },
]

function Home() {
  // UI-only filter state (not cart data), so local state / URL is fine here.
  const [category, setCategory] = useState('All')
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const query = (params.get('q') ?? '').trim()
  const words = query.toLowerCase().split(/\s+/).filter(Boolean)

  // Navbar "Products" link (/#products) scrolls down to the product section.
  useEffect(() => {
    if (location.hash === '#products') {
      document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })
    }
  }, [location.key, location.hash])

  const visible = products.filter(
    (p) => (category === 'All' || p.category === category) && matches(p, words),
  )

  const clearSearch = () => navigate('/', { replace: true })
  const clearAll = () => {
    setCategory('All')
    clearSearch()
  }

  const heading = query
    ? `Results for “${query}”`
    : category === 'All'
      ? 'Trending products'
      : category

  const chip =
    'inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1.5 text-sm font-medium text-indigo-700 transition hover:bg-indigo-100'

  return (
    <section>
      {!query && (
        <div className="relative mb-8 overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-600 via-violet-600 to-fuchsia-600 px-6 py-10 text-white shadow-lg sm:px-10 sm:py-14">
          <div className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-white/10 blur-2xl" aria-hidden="true" />
          <div className="absolute -bottom-20 right-24 h-48 w-48 rounded-full bg-fuchsia-300/20 blur-2xl" aria-hidden="true" />
          <p className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            Mega Sale is live
          </p>
          <h1 className="mt-4 max-w-xl text-3xl font-extrabold leading-tight sm:text-5xl">
            Shop smarter. Up to 60% off on top picks
          </h1>
          <p className="mt-3 max-w-lg text-white/85">
            Discover electronics, fashion, home essentials and more, delivered free to your door.
          </p>
          <Link
            to="/#products"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-indigo-700 shadow transition hover:bg-indigo-50"
          >
            Shop now
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-white/90">
            {perks.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2">
                <Icon className="h-4 w-4" aria-hidden="true" />
                {label}
              </li>
            ))}
          </ul>
        </div>
      )}

      <CategoryBar selected={category} onSelect={setCategory} />

      <div id="products" className="mb-6 mt-10 flex scroll-mt-40 flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">{heading}</h2>
          <p className="mt-1 text-sm text-slate-500">
            Showing {visible.length} {visible.length === 1 ? 'item' : 'items'}
          </p>
        </div>
        <div className="flex flex-wrap gap-2">
          {query && (
            <button type="button" onClick={clearSearch} className={chip}>
              “{query}” <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
          {category !== 'All' && (
            <button type="button" onClick={() => setCategory('All')} className={chip}>
              {category} <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      {visible.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
          {visible.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center">
          <SearchX className="h-12 w-12 text-slate-300" aria-hidden="true" />
          <h3 className="mt-4 text-xl font-bold text-slate-900">No products found</h3>
          <p className="mt-2 max-w-sm text-slate-500">
            {query ? `We couldn't find anything matching “${query}”` : 'Nothing here yet'}
            {category !== 'All' && ` in ${category}`}. Try a different word or browse all products.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-6 rounded-lg bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-indigo-700"
          >
            Show all products
          </button>
        </div>
      )}
    </section>
  )
}

export default Home
