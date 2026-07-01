import axios from 'axios'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api',
  headers: { 'Content-Type': 'application/json' },
})

export const getData = (response) => response.data?.data ?? response.data
export const getList = (response) => {
  const data = getData(response)
  return Array.isArray(data) ? data : data?.employees || data?.results || []
}

api.interceptors.response.use((response) => response, (error) => {
  if (error.response?.status === 401) {
    localStorage.removeItem('user')
    if (!location.pathname.includes('/login')) location.href = '/login'
  }
  return Promise.reject(error)
})

export const errorMessage = (error) => error.response?.data?.message || error.response?.data?.error || 'Something went wrong. Please try again.'
export default api
