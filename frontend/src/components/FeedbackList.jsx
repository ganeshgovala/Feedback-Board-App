import FeedbackCard from './FeedbackCard.jsx'
import EmptyState from './EmptyState.jsx'
import LoadingSpinner from './LoadingSpinner.jsx'
import useFeedback from '../hooks/useFeedback.js'

const FeedbackList = ({ onRequestDelete }) => {
  const { filteredFeedback, loading } = useFeedback()

  if (loading) {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white/70 p-12 shadow-[var(--shadow-soft)]">
        <LoadingSpinner label="Loading feedback" />
      </div>
    )
  }

  if (!filteredFeedback.length) {
    return (
      <div className="rounded-3xl border border-slate-100 bg-white/70 p-12 shadow-[var(--shadow-soft)]">
        <EmptyState />
      </div>
    )
  }

  return (
    <section className="space-y-4">
      {filteredFeedback.map((item) => (
        <FeedbackCard
          key={item.id}
          feedback={item}
          onRequestDelete={onRequestDelete}
        />
      ))}
    </section>
  )
}

export default FeedbackList
