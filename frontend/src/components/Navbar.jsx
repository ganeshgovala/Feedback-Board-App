import SearchBar from './SearchBar.jsx'
import SortSelect from './SortSelect.jsx'

const Navbar = ({ onCreate }) => {
  return (
    <header className="rounded-3xl border border-white/70 bg-white/80 p-6 shadow-[var(--shadow-soft)] backdrop-blur">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
            Feedback Board
          </p>
          <h1 className="text-display text-3xl text-slate-900 sm:text-4xl">
            Product feedback, in real time.
          </h1>
        </div>
        <button
          type="button"
          onClick={onCreate}
          className="rounded-full bg-slate-900 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5 hover:bg-slate-800"
        >
          + Submit feedback
        </button>
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-4">
        <SearchBar />
        <SortSelect />
      </div>
    </header>
  )
}

export default Navbar
