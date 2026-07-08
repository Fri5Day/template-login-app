import { defineStore } from 'pinia'
import { usersApi } from '@/modules/users/infrastructure/users.api'
import type {
  UsersInterface,
  CreateUserInterface,
  UpdateUserInterface,
} from '@/modules/users/domain/types/user.types'

export const useUsersStore = defineStore('users', {
  state: () => ({
    users: [] as UsersInterface[],
    loading: false,
  }),

  actions: {
    async fetchUsers() {
      this.loading = true
      try {
        const response = await usersApi.getUsers()
        this.users = response.data
      } finally {
        this.loading = false
      }
    },

    async createUser(user: CreateUserInterface) {
      await usersApi.createUser(user)
      await this.fetchUsers()
    },

    async updateUser(id: string, user: UpdateUserInterface) {
      await usersApi.updateUser(id, user)
      await this.fetchUsers()
    },

    async deleteUser(id: string) {
      await usersApi.deleteUser(id)
      await this.fetchUsers()
    },
  },
})
