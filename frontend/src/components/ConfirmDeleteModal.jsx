import useFeedback from '../hooks/useFeedback.js'

const ConfirmDeleteModal = ({ feedbackId, onClose }) => {
  const { deleteFeedback } = useFeedback()

  if (!feedbackId) return null

  const handleDelete = async () => {
    await deleteFeedback(feedbackId)
    onClose()
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur">
      <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
        <h2 className="text-display text-2xl text-slate-900">
          Delete feedback?
        </h2>
        <p className="mt-2 text-sm text-slate-500">
          This action cannot be undone. Are you sure you want to delete this
          feedback?
        </p>
        <div className="mt-5 flex items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={handleDelete}
            className="rounded-full bg-rose-600 px-4 py-2 text-xs font-semibold text-white shadow-lg shadow-rose-600/20"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmDeleteModal
