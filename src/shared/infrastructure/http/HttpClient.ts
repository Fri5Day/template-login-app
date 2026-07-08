import axios from 'axios'
import router from '../../../app/router/index'

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      router.push('/login')
    }

    if (error.response?.status === 403) {
      console.error('Sem permissão')
    }
    return Promise.reject(error)
  },
)

export default api
