import { useState } from 'react'
import useFeedback from '../hooks/useFeedback.js'
import { CATEGORIES } from '../utils/constants.js'

const CreateFeedbackModal = ({ open, onClose }) => {
  const { createFeedback } = useFeedback()
  const [formState, setFormState] = useState({
    title: '',
    description: '',
    category: 'UI/UX',
    user_id: 1,
  })
  const [submitting, setSubmitting] = useState(false)

  if (!open) return null

  const handleSubmit = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    const result = await createFeedback(formState)
    setSubmitting(false)
    if (result.ok) {
      setFormState({
        title: '',
        description: '',
        category: 'UI/UX',
        user_id: 1,
      })
      onClose()
    }
  }

  const updateField = (field, value) => {
    setFormState((prev) => ({ ...prev, [field]: value }))
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/40 px-4 backdrop-blur">
      <div className="w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl">
        <div className="flex items-center justify-between">
          <h2 className="text-display text-2xl text-slate-900">
            Create feedback
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500"
          >
            Close
          </button>
        </div>
        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Title
            </label>
            <input
              value={formState.title}
              onChange={(event) => updateField('title', event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Description
            </label>
            <textarea
              rows={4}
              value={formState.description}
              onChange={(event) => updateField('description', event.target.value)}
              required
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            />
          </div>
          <div>
            <label className="text-xs font-semibold uppercase tracking-[0.2em] text-slate-400">
              Category
            </label>
            <select
              value={formState.category}
              onChange={(event) => updateField('category', event.target.value)}
              className="mt-2 w-full rounded-2xl border border-slate-200 px-4 py-3 text-sm outline-none focus:border-slate-400"
            >
              {CATEGORIES.filter((item) => item !== 'All').map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
          <button
            type="submit"
            disabled={submitting}
            className="w-full rounded-2xl bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {submitting ? 'Submitting...' : 'Submit feedback'}
          </button>
        </form>
      </div>
    </div>
  )
}

export default CreateFeedbackModal
