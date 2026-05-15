import CategoryBadge from './CategoryBadge.jsx'
import StatusBadge from './StatusBadge.jsx'
import { formatDate } from '../utils/formatters.js'
import useFeedback from '../hooks/useFeedback.js'

const FeedbackCard = ({ feedback, onRequestDelete }) => {
  const { upvoteFeedback, updateStatus } = useFeedback()

  return (
    <article className="rounded-3xl border border-white/70 bg-white/90 p-5 shadow-[var(--shadow-soft)] transition hover:-translate-y-1">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <CategoryBadge category={feedback.category} />
            <StatusBadge status={feedback.status} />
          </div>
          <h3 className="mt-3 text-lg font-semibold text-slate-900">
            {feedback.title}
          </h3>
          <p className="mt-2 text-sm text-slate-600">
            {feedback.description}
          </p>
        </div>
        <div className="flex flex-col items-end gap-3">
          <button
            type="button"
            onClick={() => upvoteFeedback(feedback.id)}
            className="flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-slate-900/20 transition hover:-translate-y-0.5"
          >
            <span className="text-base">▲</span>
            {feedback.votes || 0}
          </button>
          <div className="text-xs text-slate-400">
            {formatDate(feedback.created_at)}
          </div>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <select
          value={feedback.status}
          onChange={(event) => updateStatus(feedback.id, event.target.value)}
          className="rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700"
        >
          {['Open', 'Planned', 'In Progress', 'Completed'].map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onRequestDelete(feedback.id)}
            className="rounded-full border border-rose-200 px-4 py-2 text-xs font-semibold text-rose-600 transition hover:bg-rose-50"
          >
            Delete
          </button>
        </div>
      </div>
    </article>
  )
}

export default FeedbackCard
