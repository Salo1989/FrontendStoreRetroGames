import axios from 'axios'

const apiBaseUrl = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080'

const axiosClient = axios.create({
  baseURL: apiBaseUrl,
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
})

const extractErrorMessage = (error) => {
  const data = error.response?.data

  if (typeof data === 'string') {
    return data
  }

  if (Array.isArray(data?.errors)) {
    return data.errors
      .map((item) => item.defaultMessage || item.message || String(item))
      .join(' ')
  }

  if (data?.errors && typeof data.errors === 'object') {
    return Object.values(data.errors).flat().join(' ')
  }

  return data?.message || data?.error || error.response?.statusText || 'Request failed'
}

const clearAuthAndRedirect = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('authEmail')
  localStorage.removeItem('authRole')
  if (window.location.pathname !== '/login') {
    window.location.href = '/login'
  }
}

axiosClient.interceptors.request.use((config) => {
  const token = localStorage.getItem('authToken')

  if (token && config.headers) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

axiosClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!error.response) {
      return Promise.reject(new Error('Network error: could not reach backend.'))
    }

    const status = error.response.status
    const serverMessage = extractErrorMessage(error)
    const requestUrl = error.config?.url || ''

    if (status === 401) {
      if (requestUrl.includes('/api/auth/login')) {
        return Promise.reject(new Error(serverMessage || 'Invalid email or password.'))
      }

      clearAuthAndRedirect()
      return Promise.reject(new Error('Session expired. Redirecting to login.'))
    }

    if (status === 403) {
      return Promise.reject(new Error('You do not have permission to perform this action.'))
    }

    return Promise.reject(new Error(serverMessage))
  },
)

export default axiosClient
