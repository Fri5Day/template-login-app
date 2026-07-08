import api from '@/shared/infrastructure/http/HttpClient'

export const authApi = {
  login: (email: string, password: string) => {
    return api.post('/auth/login', { email, password })
  },

  logout: () => {
    return api.post('/auth/logout')
  },

  checkAuth: () => {
    return api.get('/auth/me')
  },
}
