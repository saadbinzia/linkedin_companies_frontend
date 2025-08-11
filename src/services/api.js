import axios from 'axios'

// Create axios instance with default config
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || 'http://localhost:3001',
  timeout: parseInt(import.meta.env.VITE_API_TIMEOUT) || 60000, // Increased to 60 seconds for scraping
  headers: {
    'Content-Type': 'application/json',
  },
})

// Request interceptor
api.interceptors.request.use(
  (config) => {
    if (import.meta.env.VITE_ENABLE_LOGGING === 'true') {
      console.log('API Request:', config.method?.toUpperCase(), config.url)
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

// Response interceptor
api.interceptors.response.use(
  (response) => {
    if (import.meta.env.VITE_ENABLE_LOGGING === 'true') {
      console.log('API Response:', response.status, response.config.url)
    }
    return response
  },
  (error) => {
    if (import.meta.env.VITE_ENABLE_LOGGING === 'true') {
      console.error('API Error:', error.response?.status, error.config?.url, error.message)
    }
    return Promise.reject(error)
  }
)

// API methods
export const apiService = {
  // Health check
  async getHealth() {
    const response = await api.get('/health')
    return response.data
  },

  // Hello endpoint
  async getHello() {
    const response = await api.get('/')
    return response.data
  },

  // Generic GET request
  async get(url, config = {}) {
    const response = await api.get(url, config)
    return response.data
  },

  // Generic POST request
  async post(url, data = {}, config = {}) {
    const response = await api.post(url, data, config)
    return response.data
  },

  // Generic PUT request
  async put(url, data = {}, config = {}) {
    const response = await api.put(url, data, config)
    return response.data
  },

  // Generic DELETE request
  async delete(url, config = {}) {
    const response = await api.delete(url, config)
    return response.data
  },

  // Search companies on Google
  async searchCompanies(companyName, location) {
    const response = await api.post('/search', {
      companyName,
      location
    })
    return response.data
  },

  // Get Google search suggestions
  async getSuggestions(query) {
    const response = await api.get(`/suggestions?q=${encodeURIComponent(query)}`)
    return response.data
  },
}

export default api 