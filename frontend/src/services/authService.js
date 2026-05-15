import axios from 'axios'

const apiRoot = import.meta.env.VITE_API_ROOT || 'http://localhost:5000'

export const login = async (payload) => {
  const response = await axios.post(`${apiRoot}/auth/login`, payload)
  return response.data
}

export const signup = async (payload) => {
  const response = await axios.post(`${apiRoot}/auth/signup`, payload)
  return response.data
}
