import { defineStore } from 'pinia'
import { ref } from 'vue'
import { authApi } from '@/modules/auth/infrastructure/auth.api'
import type { UsersInterface } from '@/modules/users/domain/types/user.types'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<UsersInterface | null>(null)
  const isAuthenticated = ref(false)
  const authChecked = ref(false)
  const loading = ref(false)

  const login = async (email: string, password: string) => {
    loading.value = true

    try {
      const response = await authApi.login(email, password)

      if (response.status === 200) {
        await checkAuth()

        return { success: true }
      }

      return { success: false, message: 'Login falhou' }
    } finally {
      loading.value = false
    }
  }

  const logout = async () => {
    try {
      await authApi.logout()
      user.value = null
      isAuthenticated.value = false
    } finally {
      user.value = null
      isAuthenticated.value = false
      authChecked.value = false
    }
  }

  const checkAuth = async () => {
    try {
      const response = await authApi.checkAuth()

      if (response.data && response.data.id) {
        user.value = response.data
        isAuthenticated.value = true
      } else {
        user.value = null
        isAuthenticated.value = false
      }
    } catch {
      user.value = null
      isAuthenticated.value = false
    } finally {
      authChecked.value = true
    }
  }

  return {
    user,
    isAuthenticated,
    loading,
    login,
    logout,
    checkAuth,
    authChecked,
  }
})
