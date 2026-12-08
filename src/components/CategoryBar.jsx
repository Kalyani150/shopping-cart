import { LayoutGrid } from 'lucide-react'
import products from '../data/products.js'

// One entry per category, using the first product's photo as the thumbnail.
const categories = Object.values(
  products.reduce((acc, p) => {
    acc[p.category] ??= { name: p.category, image: p.image, count: 0 }
    acc[p.category].count += 1
    return acc
  }, {}),
)

function Tile({ active, onClick, label, count, children }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={active}
      className="group flex w-20 shrink-0 snap-start flex-col items-center gap-2 focus:outline-none sm:w-24"
    >
      <span
        className={`flex h-16 w-16 items-center justify-center overflow-hidden rounded-full bg-white shadow-sm ring-2 transition duration-200 sm:h-20 sm:w-20 ${
          active
            ? 'ring-4 ring-indigo-600 ring-offset-2'
            : 'ring-slate-200 group-hover:ring-indigo-300 group-hover:shadow-md group-focus-visible:ring-indigo-400'
        }`}
      >
        {children}
      </span>
      <span className="flex flex-col items-center text-center leading-tight">
        <span
          className={`text-xs font-semibold sm:text-sm ${
            active ? 'text-indigo-700' : 'text-slate-700 group-hover:text-indigo-600'
          }`}
        >
          {label}
        </span>
        <span className="text-[11px] text-slate-400">{count} items</span>
      </span>
    </button>
  )
}

function CategoryBar({ selected, onSelect }) {
  return (
    <div className="rounded-2xl bg-white p-4 shadow-sm ring-1 ring-slate-200 sm:p-5">
      <h2 className="mb-4 text-lg font-bold text-slate-900">Shop by category</h2>
      <div className="no-scrollbar -mx-4 flex snap-x gap-3 overflow-x-auto px-4 pb-1 pt-1 sm:mx-0 sm:px-1 lg:justify-between">
        <Tile
          active={selected === 'All'}
          onClick={() => onSelect('All')}
          label="All"
          count={products.length}
        >
          <span className="flex h-full w-full items-center justify-center bg-gradient-to-br from-indigo-500 to-fuchsia-500 text-white">
            <LayoutGrid className="h-7 w-7" aria-hidden="true" />
          </span>
        </Tile>
        {categories.map((c) => (
          <Tile
            key={c.name}
            active={selected === c.name}
            onClick={() => onSelect(c.name)}
            label={c.name}
            count={c.count}
          >
            <img
              src={c.image.replace('w=600', 'w=200')}
              alt=""
              loading="lazy"
              className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
            />
          </Tile>
        ))}
      </div>
    </div>
  )
}

export default CategoryBar
