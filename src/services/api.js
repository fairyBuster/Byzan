import axios from 'axios'

function getCookie(name) {
  const value = `; ${document.cookie}`
  const parts = value.split(`; ${name}=`)
  if (parts.length === 2) return parts.pop().split(';').shift()
  return null
}

const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:8001/api',
  withCredentials: false,
})

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token')
  const scheme = import.meta.env.VITE_AUTH_SCHEME || 'Bearer'
  if (token) {
    config.headers.Authorization = `${scheme} ${token}`
  }
  // Ensure JSON headers
  config.headers['Accept'] = 'application/json'
  if (!config.headers['Content-Type']) {
    config.headers['Content-Type'] = 'application/json'
  }
  const method = (config.method || 'get').toLowerCase()
  if (method !== 'get') {
    const csrf = getCookie('csrftoken')
    if (csrf) {
      config.headers['X-CSRFTOKEN'] = csrf
    }
  }
  return config
})

// Auto-refresh access token on 401 and retry original request
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response?.status
    const originalRequest = error.config || {}
    if (status === 401 && !originalRequest._retry) {
      originalRequest._retry = true
      try {
        const refresh = localStorage.getItem('refresh_token')
        if (refresh) {
          const { data } = await api.post('/auth/token/refresh/', { refresh }, { withCredentials: false })
          if (data?.access) {
            localStorage.setItem('token', data.access)
            const scheme = import.meta.env.VITE_AUTH_SCHEME || 'Bearer'
            originalRequest.headers = originalRequest.headers || {}
            originalRequest.headers.Authorization = `${scheme} ${data.access}`
            return api.request(originalRequest)
          }
        }
      } catch (e) {
        // If refresh fails, fall through to rejection
      }
    }
    return Promise.reject(error)
  }
)

export default api