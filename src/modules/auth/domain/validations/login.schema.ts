import { object, string } from 'yup'

export const loginSchema = object({
  email: string().email('Email inválido').required('Email é obrigatório'),

  password: string()
    .min(6, 'Senha deve ter no mínimo 6 caracteres')
    .required('Senha é obrigatória'),
})
