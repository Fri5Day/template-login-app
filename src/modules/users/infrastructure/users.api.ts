import api from '@/shared/infrastructure/http/HttpClient'
import type {
  UsersInterface,
  CreateUserInterface,
  UpdateUserInterface,
} from '@/modules/users/domain/types/user.types'

export const usersApi = {
  getUsers: async () => await api.get('/users'),
  getUser: async (id: string) => await api.get(`/users/${id}`),
  createUser: async (user: CreateUserInterface) =>
    await api.post<UsersInterface>('/users', user),
  updateUser: async (id: string, user: UpdateUserInterface) =>
    await api.patch<UsersInterface>(`/users/${id}`, user),
  deleteUser: async (id: string) => await api.delete(`/users/${id}`),
}
