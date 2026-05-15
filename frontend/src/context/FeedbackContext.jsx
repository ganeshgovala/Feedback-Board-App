import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import {
  createFeedback,
  deleteFeedback,
  getAllFeedback,
  updateFeedbackStatus,
  deVoteFeedback,
  upvoteFeedback,
} from '../services/feedbackService.js'
import { CATEGORIES, SORT_OPTIONS, STATUSES } from '../utils/constants.js'

export const FeedbackContext = createContext(null)

const initialFilters = {
  search: '',
  category: CATEGORIES[0],
  status: STATUSES[0],
  sort: SORT_OPTIONS[0].value,
}

export const FeedbackProvider = ({ children }) => {
  const [feedback, setFeedback] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [filters, setFilters] = useState(initialFilters)
  const [votedIds, setVotedIds] = useState(() => new Set())

  const fetchFeedback = useCallback(async () => {
    setLoading(true)
    setError('')
    try {
      const data = await getAllFeedback()
      setFeedback(Array.isArray(data) ? data : [])
    } catch (err) {
      setError('Unable to load feedback. Please try again.')
    } finally {
      setLoading(false)
    }
  }, [])

  useEffect(() => {
    fetchFeedback()
  }, [fetchFeedback])

  const handleCreate = async (payload) => {
    setError('')
    try {
      const created = await createFeedback(payload)
      if (created && created.id) {
        setFeedback((prev) => [created, ...prev])
      } else {
        await fetchFeedback()
      }
      return { ok: true }
    } catch (err) {
      setError('Unable to submit feedback. Please try again.')
      return { ok: false }
    }
  }

  const handleUpvote = async (id) => {
    const hasVoted = votedIds.has(id)
    const delta = hasVoted ? -1 : 1
    setFeedback((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, votes: Math.max(0, (item.votes || 0) + delta) }
          : item
      )
    )
    setVotedIds((prev) => {
      const next = new Set(prev)
      if (hasVoted) {
        next.delete(id)
      } else {
        next.add(id)
      }
      return next
    })
    try {
      const updated = hasVoted ? await deVoteFeedback(id) : await upvoteFeedback(id)
      if (updated && typeof updated === 'object') {
        setFeedback((prev) =>
          prev.map((item) =>
            item.id === id ? { ...item, ...updated } : item
          )
        )
      }
    } catch (err) {
      setError('Unable to upvote right now.')
      setVotedIds((prev) => {
        const next = new Set(prev)
        if (hasVoted) {
          next.add(id)
        } else {
          next.delete(id)
        }
        return next
      })
      fetchFeedback()
    }
  }

  const handleStatusUpdate = async (id, status) => {
    try {
      const updated = await updateFeedbackStatus(id, status)
      setFeedback((prev) =>
        prev.map((item) =>
          item.id === id ? { ...item, status, ...updated } : item
        )
      )
    } catch (err) {
      setError('Unable to update status right now.')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteFeedback(id)
      setFeedback((prev) => prev.filter((item) => item.id !== id))
    } catch (err) {
      setError('Unable to delete feedback right now.')
    }
  }

  const filteredFeedback = useMemo(() => {
    const normalized = filters.search.trim().toLowerCase()
    let list = [...feedback]

    if (normalized) {
      list = list.filter((item) =>
        `${item.title} ${item.description}`.toLowerCase().includes(normalized)
      )
    }

    if (filters.category !== 'All') {
      list = list.filter((item) => item.category === filters.category)
    }

    if (filters.status !== 'All') {
      list = list.filter((item) => item.status === filters.status)
    }

    if (filters.sort === 'votes') {
      list.sort((a, b) => (b.votes || 0) - (a.votes || 0))
    } else {
      list.sort((a, b) =>
        new Date(b.created_at || 0) - new Date(a.created_at || 0)
      )
    }

    return list
  }, [feedback, filters])

  const categoryCounts = useMemo(() => {
    return feedback.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] || 0) + 1
      return acc
    }, {})
  }, [feedback])

  const statusCounts = useMemo(() => {
    return feedback.reduce((acc, item) => {
      acc[item.status] = (acc[item.status] || 0) + 1
      return acc
    }, {})
  }, [feedback])

  const value = {
    feedback,
    filteredFeedback,
    loading,
    error,
    filters,
    categoryCounts,
    statusCounts,
    setFilters,
    setError,
    refresh: fetchFeedback,
    createFeedback: handleCreate,
    upvoteFeedback: handleUpvote,
    updateStatus: handleStatusUpdate,
    deleteFeedback: handleDelete,
  }

  return (
    <FeedbackContext.Provider value={value}>{children}</FeedbackContext.Provider>
  )
}
