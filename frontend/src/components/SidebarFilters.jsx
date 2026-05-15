import useFeedback from '../hooks/useFeedback.js'
import { CATEGORIES, STATUSES } from '../utils/constants.js'
import { cx } from '../utils/classNames.js'

const FilterGroup = ({ title, items, activeValue, onChange, counts }) => {
  return (
    <div className="space-y-3">
      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        {title}
      </p>
      <div className="flex flex-wrap gap-2">
        {items.map((item) => {
          const isActive = item === activeValue
          return (
            <button
              key={item}
              type="button"
              onClick={() => onChange(item)}
              className={cx(
                'rounded-full px-3 py-1 text-xs font-semibold transition',
                isActive
                  ? 'bg-slate-900 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              )}
            >
              <span className="mr-2">{item}</span>
              {item !== 'All' && counts?.[item] ? (
                <span className="rounded-full bg-white/20 px-2 py-0.5 text-[10px]">
                  {counts[item]}
                </span>
              ) : null}
            </button>
          )
        })}
      </div>
    </div>
  )
}

const SidebarFilters = () => {
  const { filters, setFilters, categoryCounts, statusCounts } = useFeedback()

  return (
    <aside className="space-y-6 rounded-3xl border border-white/70 bg-white/80 p-5 shadow-[var(--shadow-soft)] backdrop-blur">
      <div>
        <p className="text-display text-2xl text-slate-900">Filters</p>
        <p className="mt-2 text-sm text-slate-500">
          Narrow down feedback by category or status.
        </p>
      </div>
      <FilterGroup
        title="Category"
        items={CATEGORIES}
        activeValue={filters.category}
        onChange={(value) =>
          setFilters((prev) => ({ ...prev, category: value }))
        }
        counts={categoryCounts}
      />
      <FilterGroup
        title="Status"
        items={STATUSES}
        activeValue={filters.status}
        onChange={(value) =>
          setFilters((prev) => ({ ...prev, status: value }))
        }
        counts={statusCounts}
      />
    </aside>
  )
}

export default SidebarFilters
