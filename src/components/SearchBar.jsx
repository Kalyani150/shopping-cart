import { useLocation, useNavigate, useSearchParams } from 'react-router-dom'
import { Search, X } from 'lucide-react'

// The search text lives in the URL (/?q=...), so it works from any page
// and the Products page can read it. No cart data here, so no Redux needed.
function SearchBar({ className = '' }) {
  const [params] = useSearchParams()
  const navigate = useNavigate()
  const { pathname } = useLocation()
  const onProducts = pathname === '/'
  const query = onProducts ? (params.get('q') ?? '') : ''

  const go = (value, replace) =>
    navigate(value ? `/?q=${encodeURIComponent(value)}` : '/', { replace })

  const handleChange = (value) => go(value, onProducts)

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault()
        go(query.trim(), onProducts)
      }}
      className={`flex items-center rounded-full bg-slate-100 ring-1 ring-slate-200 transition focus-within:bg-white focus-within:ring-2 focus-within:ring-indigo-500 ${className}`}
    >
      <Search className="ml-4 h-4 w-4 shrink-0 text-slate-400" aria-hidden="true" />
      <input
        type="search"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        placeholder="Search products..."
        aria-label="Search products"
        className="min-w-0 flex-1 bg-transparent py-2.5 pl-3 pr-4 text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={() => handleChange('')}
          aria-label="Clear search"
          className="mr-2 flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </form>
  )
}

export default SearchBar
