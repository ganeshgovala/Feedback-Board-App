import { useState } from 'react'
import Navbar from '../components/Navbar.jsx'
import SidebarFilters from '../components/SidebarFilters.jsx'
import FeedbackList from '../components/FeedbackList.jsx'
import CreateFeedbackModal from '../components/CreateFeedbackModal.jsx'
import ConfirmDeleteModal from '../components/ConfirmDeleteModal.jsx'
import useFeedback from '../hooks/useFeedback.js'

const HomePage = () => {
  const { error, setError } = useFeedback()
  const [createOpen, setCreateOpen] = useState(false)
  const [pendingDelete, setPendingDelete] = useState(null)

  return (
    <div className="space-y-6">
      <Navbar onCreate={() => setCreateOpen(true)} />
      {error ? (
        <div className="rounded-2xl border border-rose-100 bg-rose-50 px-4 py-3 text-sm text-rose-700">
          <div className="flex items-center justify-between gap-4">
            <span>{error}</span>
            <button
              className="rounded-full border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-700 transition hover:bg-rose-100"
              onClick={() => setError('')}
              type="button"
            >
              Dismiss
            </button>
          </div>
        </div>
      ) : null}
      <div className="grid gap-6 lg:grid-cols-[280px_1fr]">
        <SidebarFilters />
        <FeedbackList onRequestDelete={setPendingDelete} />
      </div>

      <CreateFeedbackModal
        open={createOpen}
        onClose={() => setCreateOpen(false)}
      />
      <ConfirmDeleteModal
        feedbackId={pendingDelete}
        onClose={() => setPendingDelete(null)}
      />
    </div>
  )
}

export default HomePage
