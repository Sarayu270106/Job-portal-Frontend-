import axios from 'axios'

const API = axios.create({ baseURL: '/api' })

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('js_token')
  if (token) config.headers.Authorization = `Bearer ${token}`
  return config
})

export const authService = {
  async login(email, password) {
    const { data } = await API.post('/auth/login', { email, password })
    return data // { user, token }
  },

  async register(payload) {
    const { data } = await API.post('/auth/register', payload)
    return data
  },

  async getProfile() {
    const { data } = await API.get('/auth/me')
    return data
  },
}

export default API