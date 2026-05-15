import { useEffect, useState } from 'react'
import useDebounce from '../hooks/useDebounce.js'
import useFeedback from '../hooks/useFeedback.js'

const SearchBar = () => {
  const { filters, setFilters } = useFeedback()
  const [value, setValue] = useState(filters.search)
  const debounced = useDebounce(value, 250)

  useEffect(() => {
    setFilters((prev) => ({ ...prev, search: debounced }))
  }, [debounced, setFilters])

  return (
    <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-2 shadow-sm">
      <span className="text-slate-400">Search</span>
      <input
        value={value}
        onChange={(event) => setValue(event.target.value)}
        placeholder="Search by title, description..."
        className="w-full bg-transparent text-sm text-slate-700 outline-none placeholder:text-slate-400"
      />
    </div>
  )
}

export default SearchBar
