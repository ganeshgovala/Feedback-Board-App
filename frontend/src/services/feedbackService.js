import apiClient from './apiClient.js'

export const getAllFeedback = async () => {
  const response = await apiClient.get('/')
  return response.data
}

export const createFeedback = async (payload) => {
  const response = await apiClient.post('/postFeedback', payload)
  console.log(response.data);
  return response.data
}

export const upvoteFeedback = async (id) => {
  const response = await apiClient.patch(`/${id}/upvote`)
  return response.data
}

export const deVoteFeedback = async (id) => {
  const response = await apiClient.patch(`/${id}/devote`)
  return response.data
}

export const updateFeedbackStatus = async (id, status) => {
  const response = await apiClient.patch(`/${id}/updateStatus`, { status })
  return response.data
}

export const deleteFeedback = async (id) => {
  const response = await apiClient.delete(`/${id}/delete`)
  return response.data
}
