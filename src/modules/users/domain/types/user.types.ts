export interface UsersInterface {
  id: string
  name: string
  email: string
  createdAt?: string
  updatedAt?: string
}

export interface CreateUserInterface {
  name: string
  email: string
  password: string
}

export interface UpdateUserInterface {
  name?: string
  email?: string
  password?: string
}
