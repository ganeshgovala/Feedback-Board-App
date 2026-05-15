import useFeedback from '../hooks/useFeedback.js'
import { SORT_OPTIONS } from '../utils/constants.js'

const SortSelect = () => {
  const { filters, setFilters } = useFeedback()

  return (
    <div className="flex items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
      <span className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
        Sort
      </span>
      <select
        value={filters.sort}
        onChange={(event) =>
          setFilters((prev) => ({ ...prev, sort: event.target.value }))
        }
        className="bg-transparent text-sm font-semibold text-slate-700 outline-none"
      >
        {SORT_OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  )
}

export default SortSelect
